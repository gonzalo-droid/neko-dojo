# app-ads.txt: what it is and how to set it up for AdMob

Wenas wenas. If you have an app with AdMob ads, sooner or later it will ask you for a file called `app-ads.txt`. It can be a single line and it's quick to upload, but one of my iPhone apps showed up as unverified even though **the file was fine**. Here I explain what it is, how to set it up in both stores and what to check when AdMob says it can't find it.

## What app-ads.txt is

It's a public text file you put on your website to say **who can sell the ads in your apps**. If someone publishes a fake app that pretends to be yours, advertisers can check that the account isn't authorized. The format was defined by [IAB Tech Lab](https://iabtechlab.com/ads-txt/), the organization behind digital advertising standards, and AdMob reads it.

Since January 2025, [AdMob asks you to verify new apps with this file](https://support.google.com/admob/answer/14538460?hl=en). Until you do, *the app can't fully serve ads*.

## What goes inside

One line for each account you authorize:

```text
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

| Field | What it is |
| --- | --- |
| `google.com` | The company that sells the ads |
| `pub-0000000000000000` | Your AdMob publisher ID |
| `DIRECT` | The account is yours. If someone else runs it for you, use `RESELLER` |
| `f08c47fec0942fa0` | The code that identifies Google. It's the same for everyone |

**Copy it from AdMob**, under *Apps → app-ads.txt → How to set up app-ads.txt*, because it already has your ID there.

## How to set it up step by step

**1. Upload the file to the root of your domain.** It has to open at `https://yourdomain.com/app-ads.txt`, with no folders in between. This website runs on Next.js, so all I had to do was put it in `public/app-ads.txt`.

If your website redirects by language, like this one, check that the file is left out of that rule. My `proxy.ts` skips anything with a dot in its name:

```ts
export const config = {
  matcher: ["/((?!_next|api|.*opengraph-image|.*\\..*).*)"],
};
```

**2. Check that it responds.** It should return a `200` and show your line:

```bash
curl -i https://nekodojo.app/app-ads.txt
```

**3. Add your website to the app's store listing.** AdMob doesn't ask you for the domain: it takes it from the store. The field depends on which one:

| Store | Field | When you can change it |
| --- | --- | --- |
| Google Play | Website, under *Store settings → Store listing contact details* | Any time |
| App Store | *Marketing URL* | When you publish a new version |

The domain is enough, for example `https://nekodojo.app`.

**4. Ask for verification.** In AdMob, open the app's settings, click *Verify app* and then *Check for updates*. Google says it can take [up to 24 hours](https://support.google.com/admob/answer/9363762?hl=en) to read the file.

![AdMob reads the store listing, takes the website domain from it and looks for app-ads.txt at the root](/blog/app-ads-txt-admob-recorrido-en.webp)

## What happened to me with MTCQuiz

In November I published [MTCQuiz](/en/apps/mtcquiz) for iPhone and AdMob told me it hadn't found any `app-ads.txt` file. I opened the file in the browser and there it was, with my correct ID.

The problem was in the store listing. In the first version I had filled in the support URL and left **the marketing URL, the one AdMob reads**, empty. I added it in version 1.0.1, but a day later AdMob still showed the same warning, and the last crawl date was blank. It hadn't read the store again yet. When it finally did, it verified the app, and it's still verified today.

So you're not waiting blindly, you can ask Apple which website your app has. Replace the number with your app's ID:

```bash
curl -s "https://itunes.apple.com/lookup?id=6800840447&country=pe" | grep -o '"sellerUrl":"[^"]*"'
```

If your domain shows up there and the file responds, you've done your part. AdMob can take [up to 7 days](https://support.google.com/admob/answer/9776740?hl=en) to notice a website change.

## If you change domains

I used to use my portfolio's domain for my apps, and now their listings point to `nekodojo.app`. When I made the change, [AnimeQuote](/en/apps/animequote) for iPhone was still verified with the old domain. If I had shut it down that day, AdMob would have had no file to read.

The [specification](https://github.com/InteractiveAdvertisingBureau/Supply-Chain-Validation/blob/main/app-ads.txt.md) recommends **keeping the file on both domains for a good while**, and that's how I still have it.

## What to check if it doesn't verify

1. The file opens at the root of the domain and returns `200`.
2. The `pub-` in the file belongs to the AdMob account the app uses.
3. The public store listing shows your website. In the App Store, use the same one in every language, because AdMob keeps the last one it read.
4. 24 hours have passed, or 7 days if you changed the website in the listing.
5. The app requested at least one ad in the last 7 days. If it didn't, it may not even appear in AdMob's list.

*And if you find a line you don't recognize, find out whose it is before deleting it.* One file can authorize several accounts, and mine has two.

If your app isn't out yet, start today with the file and the website field. That way, when you publish it, AdMob already has something to read.
