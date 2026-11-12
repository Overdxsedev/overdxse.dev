import Link from 'next/link'

const DISCORD = 'https://discord.gg/fddE3NAQN8'
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export const metadata = {
  title: 'Privacy · Lantern',
  description: 'How Lantern collects, uses and stores data, and your rights.',
}

export default function Privacy() {
  return (
    <main>
      <header className="nav wrap">
        <Link className="brand" href="/"><img src="/icon-512.png" alt="" width="28" height="28" />Lantern</Link>
        <a className="btn btn-sm" href={DISCORD} {...ext}>Join the Discord</a>
      </header>

      <article className="wrap">
        <div className="legal">
        <h1>Privacy</h1>
        <p className="updated">Last updated: 12 November 2026</p>

        <p>Lantern only collects what it needs to keep the community safe and to keep the app running well.</p>

        <h2>What we collect</h2>
        <ul>
          <li><strong>Your key and linked accounts.</strong> Your VRChat/Discord ID. Keys are stored hashed and can&apos;t be read back after creation, even by staff.</li>
          <li><strong>Usage stats.</strong> About once a minute the app sends counts of players seen, flag and watch alerts, alt flags and reports sent, plus how long the app was active, your Lantern version and your operating system. These are stored per day under a one-way hash of your VRChat ID, not your name.</li>
          <li><strong>Online status.</strong> Whether your app is currently running.</li>
          <li><strong>Misuse signals.</strong> A hashed IP, rough network and country, your app version string and which features you used. This is how shared keys are detected. No hardware or device IDs are collected.</li>
          <li><strong>Reports.</strong> Everything you include in a report or add to a case, including details, links, images and evidence, along with who sent it. Reports from the app also include how often and when you last saw that player, but never where.</li>
          <li><strong>Shared player cache.</strong> VRChat display names for players the app sees, so other members don&apos;t have to look them up again.</li>
          <li><strong>Tickets and appeals.</strong> The answers you give when opening one.</li>
          <li><strong>Error reports.</strong> Only if you turn them on in the app. They&apos;re off by default, and your PC username is removed.</li>
        </ul>
        <p>Your world and instance are never sent, and neither is who you were with. Only player names go to the shared cache, without any location.</p>

        <h2>Why</h2>
        <ul>
          <li>To spot shared keys and misuse.</li>
          <li>To see how Lantern is used and fix problems.</li>
          <li>To let staff review reports and keep cases on record.</li>
        </ul>
        <p>We process this data based on our legitimate interest in keeping VRChat communities safe and preventing misuse of Lantern (GDPR Article 6(1)(f)). Error reports are only sent if you agree to it.</p>

        <h2>Who can see it</h2>
        <ul>
          <li>Overall usage totals are visible in the app and to staff. Per-user usage and misuse data is only visible to the owner.</li>
          <li>Staff can see who has a key and which Discord account it&apos;s linked to.</li>
          <li>Flag reasons and evidence notes are visible to everyone using Lantern. Pending reports are only visible to staff and the person who sent them.</li>
          <li>Other VRChat groups can ask us for information about people who have been reported, so they can keep their own communities safe.</li>
          <li>Lantern runs on Discord, Cloudflare and VRChat, so they handle some of this data. They&apos;re based in the US, so some data is processed outside the EU.</li>
          <li><strong>Lantern does not, and never will sell your data.</strong></li>
        </ul>

        <h2>How long we keep it</h2>
        <ul>
          <li>Misuse signals: 30 days.</li>
          <li>Usage stats and error reports: 90 days.</li>
          <li>Shared player cache: 180 days after a player was last seen.</li>
          <li>Tickets and appeal messages: 1 year after they&apos;re closed.</li>
          <li>Reports, evidence and list entries: until staff remove them.</li>
          <li>Your key and linked accounts: until your key is removed or you ask us to delete them.</li>
          <li>Backups are encrypted and kept for 14 days, so deleted data can take up to 14 days to disappear from them.</li>
        </ul>

        <h2>Your choices and rights</h2>
        <ul>
          <li>Error reports are opt-in and can be turned off at any time.</li>
          <li>Usage stats are part of using Lantern and can&apos;t be turned off.</li>
          <li>You can ask what we hold about you, and ask us to correct or delete it. Open <a href={DISCORD} {...ext}>a ticket in our Discord server</a> or DM overdxse.dev on Discord, and we&apos;ll answer as quickly as possible, usually within a week and always within a month.</li>
          <li>We may keep reports and list entries when they&apos;re needed to keep others safe. If you&apos;ve been reported, we won&apos;t tell you who reported you.</li>
          <li>If you&apos;re unhappy with how we handle your data, please let us know first and we&apos;ll do our best to sort it out. You can also contact Datatilsynet, the Danish data protection authority.</li>
        </ul>

        <h2>Disclaimer</h2>
        <ul>
          <li>Lantern entries are observations and suggestions from our community, not proof of guilt or legal grounds for punishment. Use your own judgement.</li>
          <li>We are not law enforcement and won&apos;t report crimes to the police for you. If you have been the victim of a crime, or have evidence of one, we strongly urge you to report it yourself.</li>
          <li>Hate speech and harassment are not tolerated, both in our community and in how Lantern is used.</li>
        </ul>
        </div>
      </article>
    </main>
  )
}
