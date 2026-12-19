// Start the social posting workflows on time. GitHub's own schedule never fired for this repository.
// Secrets: GITHUB_TOKEN (fine-grained, this repository only, Actions: write), TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
const REPO = 'theducdev/nguyentheduc-com';

/** Keyed by Vietnam time. Telegram reminders run about 20 minutes ahead of the planned time. */
const SLOTS = {
  '07:38': { time: '08:00' },
  '09:03': { channel: 'threads', kind: 'story' },
  '11:08': { time: '11:30' },
  '12:03': { channel: 'page', kind: 'prompt' },
  '14:38': { time: '15:00' },
  '18:08': { time: '18:30' },
  '20:03': { channel: 'page', kind: 'repo' },
  '20:38': { time: '21:00' },
  '21:33': { channel: 'threads', kind: 'repo' },
};

/** The workflow to start at this moment, or null when nothing is planned. */
export function jobAt(timestamp) {
  // Vietnam is UTC+7 all year
  const local = new Date(timestamp + 7 * 3600_000).toISOString();
  const slot = SLOTS[local.slice(11, 16)];
  if (!slot) return null;
  if (slot.time) return { workflow: 'send-due-facebook-post.yml', inputs: { time: slot.time, date: local.slice(0, 10), dry_run: 'false' } };
  // The Page and Threads run a day behind the personal profile
  const yesterday = new Date(timestamp - 17 * 3600_000).toISOString().slice(0, 10);
  return { workflow: 'publish-social.yml', inputs: { channel: slot.channel, slug: slot.kind, folder: `content-plan/facebook/${yesterday}`, dry_run: 'false' } };
}

async function start({ workflow, inputs }, env) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${workflow}/dispatches`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'social-scheduler' },
    body: JSON.stringify({ ref: 'main', inputs }),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

export default {
  async scheduled(event, env) {
    const job = jobAt(event.scheduledTime);
    if (!job) return;
    try {
      await start(job, env);
      console.log('Started', JSON.stringify(job));
    } catch (error) {
      const text = `❌ Không chạy được lịch đăng bài (${Object.values(job.inputs).slice(0, 3).join(' ')}): ${error.message}`;
      await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text }),
      });
      throw error;
    }
  },
};
