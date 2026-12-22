# Jetpack Compose: what it is and how to use it on Android

Wenas wenas. The screens in my Android apps are built with Jetpack Compose: [MTCQuiz](/en/apps/mtcquiz), [AnimeQuote](/en/apps/animequote) and now [Rendi](/en/apps/rendi). This post covers what it is, how to add it to a project and the ideas you need to build a screen. There are also **three mistakes I made** and how I fixed them, with code from the apps.

## What Jetpack Compose is

Jetpack Compose is the toolkit [Google recommends](https://developer.android.com/compose) for building native interfaces on Android. You write it in Kotlin and it is **declarative**: you describe what the screen looks like for a given state, and when that state changes, Compose updates whatever needs updating.

With the previous system, Views, you laid out the screen in an XML file and then changed it from Kotlin. In Compose both live in one function:

```kotlin
@Composable
fun Greeting(name: String) {
    Text(text = "Hello, $name")
}
```

The `@Composable` annotation tells the compiler that this function draws UI. *If you pass a different name, you don't look up the text to change it: the function runs again.*

| | Views with XML | Jetpack Compose |
| --- | --- | --- |
| Where you write it | XML and Kotlin | Kotlin only |
| How it updates | You change each view by hand | You change the state |
| Lists | `RecyclerView` with its adapter | `LazyColumn` |
| Styles | `styles.xml` and themes | `MaterialTheme` |

## How to add Compose to your project

If you create a new project in Android Studio with the *Empty Activity* template, it is already set up. An existing project needs two things. The first is the compiler plugin, which since Kotlin 2.0 **uses the same version as your Kotlin**:

```kotlin
plugins {
    id("org.jetbrains.kotlin.plugin.compose") version "2.5.0" // your Kotlin version
}

android {
    buildFeatures { compose = true }
}
```

The second is the BOM, a list of Compose versions that work together. You set the BOM version and leave the number off the other dependencies:

```kotlin
dependencies {
    implementation(platform("androidx.compose:compose-bom:2026.12.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
}
```

`2026.12.00` is the stable version on December 22, 2026; the [BOM page](https://developer.android.com/develop/ui/compose/bom) has the current one. *Check your `compileSdk` before you upgrade: from Compose 1.12 on, the [guide](https://developer.android.com/develop/ui/compose/compiler) asks for `compileSdk` 37 and AGP 9.*

## State and recomposition

Recomposition is when Compose calls your functions again because some data changed. For it to notice the change, that data has to be state:

```kotlin
var showDialog by rememberSaveable { mutableStateOf(false) }

ListItem(
    headlineContent = { Text("Language") },
    modifier = Modifier.clickable { showDialog = true }
)

if (showDialog) {
    AlertDialog(
        onDismissRequest = { showDialog = false },
        // title, languages and button
    )
}
```

This is a simplified version of how I open the language dialog in AnimeQuote's settings. There is no `dialog.show()`: the dialog exists while `showDialog` is `true`.

`remember` keeps the value between recompositions but loses it when you rotate the phone. **`rememberSaveable` keeps it** when Android recreates the screen too ([docs](https://developer.android.com/develop/ui/compose/state)).

### State goes down, events go up

A function that holds its own state is harder to reuse and test. It helps to pass the state in from outside, which is called *state hoisting*. This is a habit card in AnimeQuote, trimmed:

```kotlin
@Composable
fun HabitCard(
    progress: HabitWithProgress,
    onToggleToday: () -> Unit,
    onOpenDetail: () -> Unit,
    modifier: Modifier = Modifier
)
```

The card receives the progress and reports taps, and the `ViewModel` decides what to do. *Thanks to that I have one `@Preview` with the habit completed and another without, and I don't need to open the app.*

![The ViewModel passes state to HabitCard, and HabitCard sends events back, such as onToggleToday](/blog/android-jetpack-compose-estado-en.webp)

## Layouts, modifiers and lists

Almost everything is built with `Column` (one below the other), `Row` (side by side) and `Box` (one on top of the other). Size, spacing, background and taps go in the `Modifier`, and there **the order changes the result**, because each modifier applies on top of the previous one:

```kotlin
// The background covers the padding too
Text("Hello", Modifier.background(Color.Yellow).padding(16.dp))

// The background only covers the text
Text("Hello", Modifier.padding(16.dp).background(Color.Yellow))
```

![With background before padding the color fills the whole box; with padding before background it only paints behind the text](/blog/android-jetpack-compose-modificadores-en.webp)

For long lists there is `LazyColumn`, which only composes what is visible. The habit list looks like this:

```kotlin
LazyColumn(
    contentPadding = PaddingValues(16.dp),
    verticalArrangement = Arrangement.spacedBy(16.dp)
) {
    items(items = state.habits, key = { it.habit.id }) { progress ->
        HabitCard(
            progress = progress,
            onToggleToday = { onToggleToday(progress.habit.id) },
            onOpenDetail = { onOpenHabitDetail(progress.habit.id) }
        )
    }
}
```

**Don't forget `key`.** Without it, Compose identifies each item by its position, and if you delete one from the middle, the ones below can lose their state ([docs](https://developer.android.com/develop/ui/compose/lists)).

## Navigating between screens

Since Navigation 2.8, a screen can be a Kotlin class instead of a string. This is how I use it in MTCQuiz:

```kotlin
@Serializable
data class DetailScreenRoute(val categoryId: String)

// To open the screen
navController.navigate(DetailScreenRoute(categoryId = categoryId))

// To read the argument
composable<DetailScreenRoute> { entry ->
    val route = entry.toRoute<DetailScreenRoute>()
}
```

**If an argument is missing, the project doesn't compile.** AnimeQuote still uses string routes, like `"home?quoteId=$id"`, and there I had to encode the IDs by hand: one with an `&` split the route in two. *If you use this library, start with classes.*

In Rendi, which is newer, I use [Navigation 3](https://developer.android.com/guide/navigation/navigation-3), a library designed for Compose and [stable since November 2025](https://developer.android.com/jetpack/androidx/releases/navigation3). There, **the screen stack is a list you manage yourself**, like any other state, and `NavDisplay` shows the last one.

## Three mistakes I made with Compose

### Configuring an object on every recomposition

On MTCQuiz's home screen I created the AdMob banner like this:

```kotlin
val adView = remember { AdView(context) }
adView.adUnitId = bannerAdId
```

The `remember` was fine, but the second line sat outside it and **ran on every recomposition**. The ads SDK accepts that ID only once, so the app crashed. I fixed it by moving the setup inside `remember` and the loading into a `LaunchedEffect`:

```kotlin
val adView = remember {
    AdView(context).apply {
        adUnitId = bannerAdId
        setAdSize(adSize)
    }
}

LaunchedEffect(Unit) {
    adView.loadAd(AdRequest.Builder().build())
}

DisposableEffect(Unit) {
    onDispose { adView.destroy() }
}
```

A composable function can run many times, [even on every frame of an animation](https://developer.android.com/develop/ui/compose/mental-model). Anything that should happen once goes in an effect.

### Defining only some of the theme colors

In AnimeQuote I set my purples in `darkColorScheme` and left several colors undefined. Switches that were off and the background of bottom sheets came out in a purple gray that wasn't mine. **Material fills in whatever you don't define with its own colors**, and it doesn't warn you. I had to add the ones those components use:

```kotlin
private val AppColorScheme = darkColorScheme(
    primary = AccentPurple,
    surface = SurfaceDark,
    surfaceContainerLow = SurfaceDark,                 // bottom sheets
    surfaceContainerHighest = SurfaceContainerHighest, // switch when off
    // ...
)
```

### Forgetting `weight` in a row

On the habit detail screen, the close button disappeared when the description was long: the text took the full width and pushed the button off the screen. One line fixed it:

```kotlin
Row(horizontalArrangement = Arrangement.SpaceBetween) {
    Row(Modifier.weight(1f)) { /* icon and texts */ }
    IconButton(onClick = onNavigateBack) { /* close */ }
}
```

*Always test with a long text; with "Read" everything fits.*

## Is it worth it if your app uses XML?

Yes, and you don't have to rewrite it. Google [recommends](https://developer.android.com/develop/ui/compose/migrate/strategy) **migrating little by little**: build new screens in Compose, gather the components you repeat, then replace the old screens one at a time. `ComposeView` puts Compose inside an XML screen, and `AndroidView` does the opposite. That is how I show the AdMob banner, which is still a View.

If you also have iPhone in mind, what you learn carries over to Compose Multiplatform. In Rendi I use the same `@Composable` functions on Android and iOS, on top of a [Kotlin Multiplatform](/en/blog/kotlin-multiplatform) project.

## Where to start

Create a project with *Empty Activity* and build a to-do list: a `LazyColumn` with `key`, a button to add items and the state in a `ViewModel`. That exercises almost everything in this post. Then move on to [MVVM](/en/blog/android-mvvm) to organize the code and to [testing](/en/blog/android-testing) to test your screens.
