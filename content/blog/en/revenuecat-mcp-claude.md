# RevenueCat MCP: how I use it with Claude in my apps

Wenas wenas. I'm adding subscriptions to two of my apps, [AnimeQuote](/en/apps/animequote) and [Rendi](/en/apps/rendi), and both use RevenueCat. A few weeks ago I connected its MCP to Claude Code, and now **Claude checks the RevenueCat dashboard for me**, with no screenshots from my side. This post covers what each piece is, how to connect it and what I did with it.

## What RevenueCat is

To charge for a subscription in an app, Apple and Google each give you their own system: StoreKit and Google Play Billing. That means two different codebases, plus something that checks the purchase is real and knows when it renewed or was cancelled.

**RevenueCat takes care of that side**. You add its SDK to the app, it talks to the stores, and you ask it a single question: *does this user have Premium?* In Kotlin, the answer fits on one line:

```kotlin
val CustomerInfo.hasPremium: Boolean
    get() = entitlements["premium"]?.isActive == true
```

Apple and Google still do the charging. RevenueCat **is free until your apps make 2,500 dollars a month**, and from there it charges 1% ([pricing](https://www.revenuecat.com/pricing) as of December 19, 2026).

Four words from its dashboard will help you follow the rest of the post:

| Word | What it is | In AnimeQuote |
| --- | --- | --- |
| *Product* | What people buy in the store | `monthly` and `yearly` |
| *Entitlement* | What the user unlocks by paying | `premium` |
| *Package* | A plan, with its product in each store | `$rc_monthly` and `$rc_annual` |
| *Offering* | The group of plans you show on the paywall | `default` |

![The monthly and yearly products make up the default offering, shown on the paywall, and both unlock the premium entitlement](/blog/revenuecat-mcp-claude-catalogo-en.webp)

## What an MCP is

MCP stands for *Model Context Protocol*, an [open standard](https://modelcontextprotocol.io/docs/getting-started/intro) for connecting AI applications to external systems. A service publishes an MCP server with a list of tools, and Claude uses them when it needs them. *The Vercel and Supabase connectors I used to [publish this website](/en/blog/vercel-supabase-claude) work the same way.*

It's easy to confuse with a skill, but they do different jobs. **The MCP gives Claude access; the [skill](/en/blog/skills-claude) explains the steps.** The RevenueCat plugin comes with both.

## What you get from connecting RevenueCat to Claude

RevenueCat [launched its MCP server](https://www.revenuecat.com/blog/company/introducing-revenuecat-mcp/) in September 2025, in public beta. With it, Claude can:

- View and create projects, apps, products, entitlements and offerings.
- Create a paywall from a description.
- Look up revenue, cancellations and experiment results.
- Prepare price and availability changes for App Store Connect and Google Play.

What helps me most is that **Claude sees the code and the dashboard in the same conversation**. If the app looks for an entitlement called `premium` and the dashboard calls it `Premium`, the person who pays gets nothing. *The compiler won't catch that mistake*, and now Claude can compare both sides.

## How to connect the RevenueCat MCP to Claude Code

I used the official plugin, which installs the MCP and the skills together. It takes two commands in the terminal:

```bash
claude plugins marketplace add RevenueCat/ai-toolkit
claude plugins install revenuecat
```

Then you have to give it permission:

1. Open Claude Code and type `/mcp`.
2. Pick the RevenueCat server and the option to authenticate.
3. Sign in from the browser and accept the permissions.

**There's no key to copy.** To test the connection, ask for something that only shows up in your dashboard:

> List my RevenueCat projects and tell me which apps, entitlements and offerings each one has. Don't change anything.

If you only want the MCP, without the skills, one line adds it:

```bash
claude mcp add --transport http revenuecat https://mcp.revenuecat.ai/mcp
```

*Do you use Claude on the web or in the desktop app?* There you add it as a custom connector with that same address. The [official guide](https://www.revenuecat.com/docs/tools/mcp/setup) has the steps for each plan and for other programs, such as Cursor or VS Code.

## How I used it in AnimeQuote

I had already created the project in the dashboard, with a monthly and a yearly plan. As soon as I told Claude I had authorized the MCP, it started checking. It made **eight queries in 18 seconds**:

![The queries Claude made: projects, apps, entitlements, offerings and the public key, with what it found in each one](/blog/revenuecat-mcp-claude-consultas-en.webp)

Two things came out of that. First, I had **two AnimeQuote projects**: the good one and an empty one, created a few days earlier. *If I had copied the key from the empty one, the app wouldn't have found any plans.* Second, the entitlement was called exactly `premium`, as the code expects, and had both plans inside. This is the response, trimmed:

```json
{
  "lookup_key": "premium",
  "state": "active",
  "products": [
    { "store_identifier": "monthly", "duration": "P1M" },
    { "store_identifier": "yearly", "duration": "P1Y" }
  ]
}
```

With that settled, Claude got the test key through the same MCP and saved it outside the repository.

### Testing purchases without the stores

RevenueCat has a [Test Store](https://www.revenuecat.com/docs/test-and-launch/sandbox/test-store), a pretend store for testing purchases **without setting anything up at Apple or Google**. We used it to test cancelling, a failed purchase, a valid purchase and restoring, first on Android and a few days later on iOS. At the end of each round, Claude asked the MCP for the customers again, and there was the test phone.

That store's key starts with `test_` and **can't reach the version you publish**: the SDK closes the app on purpose if it finds it there. So that it doesn't depend on my memory, the Android build fails first:

```kotlin
val releaseKey = gradleText("QUOTEANIME_REVENUECAT_KEY")
require(!releaseKey.startsWith("test_")) {
    "QUOTEANIME_REVENUECAT_KEY is a Test Store key"
}
```

Premium isn't on sale in AnimeQuote yet. I still have to create the real products in both stores and test renewal and expiration before I publish it.

## How it's going in Rendi

Rendi is the app we're working on now, for checking on your phone what your apps earn with AdMob. It's built with [Kotlin Multiplatform](/en/blog/kotlin-multiplatform), and RevenueCat has an SDK for that, so **the purchase code is written once for Android and iOS**.

Here I started from the other end. Claude used the plugin's `integrate-revenuecat` skill to build the integration, and the app already knows what to do without a key: it says purchases aren't available yet and keeps working. I also changed one decision. In AnimeQuote we designed the paywall ourselves; in Rendi **RevenueCat draws it**, so I can change prices and copy without publishing another version.

The test catalog is ready: a monthly, a yearly and a lifetime plan, and in debug builds **you can already buy without paying**. I still have to create the real products in both stores. Since the plugin is installed for my user, the same connection works for both projects.

Here I found a difference with AnimeQuote. On iPhone, the Kotlin Multiplatform SDK [turns off the check](https://github.com/RevenueCat/purchases-kmp/blob/4.6.0/kn-core/build.gradle.kts) that closes the app when it carries the `test_` key. *If that key slips into the published version, anyone could turn on Premium without paying.* That's why, in Rendi, archiving the app for iPhone fails if it finds the key.

## What to watch out for

**The MCP can also write.** Claude gets in with your account's permissions, and that includes changing a project that is already selling. So far I've only used it to read. If you plan to do the same, you can connect it with a read-only v2 API key:

```bash
claude mcp add --transport http revenuecat https://mcp.revenuecat.ai/mcp \
  --header "Authorization: Bearer YOUR_READ_ONLY_KEY"
```

Other things I learned along the way:

- Ask it to tell you what it's going to change before it does, *especially if it touches prices*.
- Try things in the Test Store or a separate project first.
- Don't paste secret keys (`sk_`) in the chat or push them to the repository. The app only needs the public key.
- The paid agreements and the App Store Connect and Play Console credentials **are still yours to do**.

If you already use RevenueCat, connect it and start with the read-only query above. *For me, that was enough to find a project I didn't need.*
