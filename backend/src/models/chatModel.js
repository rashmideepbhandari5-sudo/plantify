import pool from "../config/db.js";

export async function createChatMessagesTable() {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS chat_messages (
      message_id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
      user_id INT REFERENCES users(user_id) ON DELETE SET NULL,
      session_id VARCHAR(64) NOT NULL,
      sender VARCHAR(10) NOT NULL CHECK (sender IN ('user', 'bot')),
      message TEXT NOT NULL,
      image_url VARCHAR(500),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_chat_messages_session ON chat_messages(session_id, created_at)",
  );
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_chat_messages_user ON chat_messages(user_id)",
  );
}

const BOT_REPLIES = [
  {
    match: /yellow|yellowing/i,
    reply:
      "Yellow lower leaves usually mean overwatering or a change in light. Let the top 2 inches of soil dry out, empty any standing water, and remove fully yellow leaves.",
  },
  {
    match: /brown|crispy|tip/i,
    reply:
      "Brown crispy tips are often low humidity or inconsistent watering. Check for dry air near vents and water when the top few inches are dry.",
  },
  {
    match: /light|sun/i,
    reply:
      "Most houseplants prefer bright, indirect light. Low-light plants can adapt, but avoid direct afternoon sun that scorches leaves.",
  },
  {
    match: /water|watering/i,
    reply:
      "Water thoroughly, then let the top part of the soil dry before watering again. Most indoor plants do better underwatered than sitting wet.",
  },
  {
    match: /gnat|pest|bug/i,
    reply:
      "Fungus gnats like damp soil. Let the soil dry between waterings and consider yellow sticky traps for adults.",
  },
  {
    match: /repot/i,
    reply:
      "Repot when roots circle the pot or water runs straight through. Spring is usually the safest time to move to a slightly larger pot.",
  },
  {
    match: /pet|cat|dog|safe/i,
    reply:
      "Check the plant's pet-safe label before placing it within reach. If a pet chewed a toxic plant, contact your vet right away.",
  },
];

function buildBotReply(message) {
  const found = BOT_REPLIES.find((entry) => entry.match.test(message));
  if (found) return found.reply;
  return "Tell me the plant name, how much light it gets, how often you water, and what the leaves look like so I can narrow it down.";
}

export async function createMessage({
  userId,
  sessionId,
  sender,
  message,
  imageUrl,
}) {
  const result = await pool.query(
    `INSERT INTO chat_messages (user_id, session_id, sender, message, image_url)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [userId ?? null, sessionId, sender, message, imageUrl ?? null],
  );
  return result.rows[0];
}

export async function createChatExchange({
  userId,
  sessionId,
  message,
  imageUrl,
}) {
  const userMessage = await createMessage({
    userId,
    sessionId,
    sender: "user",
    message,
    imageUrl,
  });
  const botMessage = await createMessage({
    userId,
    sessionId,
    sender: "bot",
    message: buildBotReply(message),
  });
  return [userMessage, botMessage];
}

export async function findMessagesBySession(sessionId) {
  const result = await pool.query(
    `SELECT * FROM chat_messages
     WHERE session_id = $1
     ORDER BY created_at ASC, message_id ASC`,
    [sessionId],
  );
  return result.rows;
}
