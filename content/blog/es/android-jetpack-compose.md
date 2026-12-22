# Jetpack Compose: qué es y cómo usarlo en Android

Wenas wenas. Las pantallas de mis apps Android están hechas con Jetpack Compose: [MTCQuiz](/apps/mtcquiz), [AnimeQuote](/apps/animequote) y ahora [Rendi](/apps/rendi). Aquí te cuento qué es, cómo se agrega a un proyecto y las ideas que necesitas para armar una pantalla. También van **tres errores que cometí** y cómo los arreglé, con el código de las apps.

## Qué es Jetpack Compose

Jetpack Compose es el toolkit que [Google recomienda](https://developer.android.com/compose) para crear interfaces nativas en Android. Se escribe en Kotlin y es **declarativo**: describes cómo se ve la pantalla para un estado, y cuando ese estado cambia, Compose actualiza lo que haga falta.

Con el sistema anterior, el de Views, dibujabas la pantalla en un XML y después la modificabas desde Kotlin. En Compose las dos cosas viven en una función:

```kotlin
@Composable
fun Saludo(nombre: String) {
    Text(text = "Hola, $nombre")
}
```

La anotación `@Composable` le dice al compilador que esa función dibuja interfaz. *Si le pasas otro nombre, no buscas el texto para cambiarlo: la función se vuelve a ejecutar.*

| | Views con XML | Jetpack Compose |
| --- | --- | --- |
| Dónde se escribe | XML y Kotlin | Solo Kotlin |
| Cómo se actualiza | Cambias cada vista a mano | Cambias el estado |
| Listas | `RecyclerView` con su adapter | `LazyColumn` |
| Estilos | `styles.xml` y temas | `MaterialTheme` |

## Cómo agregar Compose a tu proyecto

Si creas un proyecto nuevo en Android Studio con la plantilla *Empty Activity*, ya viene listo. En uno que ya existe necesitas dos cosas. La primera es el plugin del compilador, que desde Kotlin 2.0 **lleva la misma versión que tu Kotlin**:

```kotlin
plugins {
    id("org.jetbrains.kotlin.plugin.compose") version "2.5.0" // tu versión de Kotlin
}

android {
    buildFeatures { compose = true }
}
```

La segunda es el BOM, una lista de versiones de Compose que funcionan juntas. Pones la versión del BOM y las demás dependencias van sin número:

```kotlin
dependencies {
    implementation(platform("androidx.compose:compose-bom:2026.12.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.material3:material3")
}
```

`2026.12.00` es la versión estable al 22 de diciembre de 2026; la actual está en la [página del BOM](https://developer.android.com/develop/ui/compose/bom). *Antes de subirla, mira tu `compileSdk`: desde Compose 1.12 la [guía](https://developer.android.com/develop/ui/compose/compiler) pide `compileSdk` 37 y AGP 9.*

## Estado y recomposición

Recomposición es cuando Compose vuelve a llamar a tus funciones porque cambió un dato. Para que se entere del cambio, el dato tiene que ser un estado:

```kotlin
var showDialog by rememberSaveable { mutableStateOf(false) }

ListItem(
    headlineContent = { Text("Idioma") },
    modifier = Modifier.clickable { showDialog = true }
)

if (showDialog) {
    AlertDialog(
        onDismissRequest = { showDialog = false },
        // título, idiomas y botón
    )
}
```

Así abro el diálogo de idioma en los ajustes de AnimeQuote, simplificado. No hay un `dialog.show()`: el diálogo existe mientras `showDialog` sea `true`.

`remember` guarda el valor entre recomposiciones, pero lo pierde si giras el teléfono. **`rememberSaveable` lo conserva** también cuando Android recrea la pantalla ([documentación](https://developer.android.com/develop/ui/compose/state)).

### El estado baja y los eventos suben

Cuando una función guarda su propio estado, cuesta reutilizarla y probarla. Por eso conviene pasárselo desde afuera, lo que en inglés se llama *state hoisting*. Esta es la tarjeta de un hábito en AnimeQuote, recortada:

```kotlin
@Composable
fun HabitCard(
    progress: HabitWithProgress,
    onToggleToday: () -> Unit,
    onOpenDetail: () -> Unit,
    modifier: Modifier = Modifier
)
```

La tarjeta recibe el progreso y avisa cuando la tocan, y quien decide qué hacer es el `ViewModel`. *Gracias a eso tengo un `@Preview` con el hábito completado y otro sin completar, sin abrir la app.*

![El ViewModel le pasa el estado a HabitCard y HabitCard le devuelve los eventos, como onToggleToday](/blog/android-jetpack-compose-estado.webp)

## Layouts, modificadores y listas

Casi todo se arma con `Column` (uno debajo del otro), `Row` (uno al lado del otro) y `Box` (uno encima del otro). El tamaño, el espacio, el fondo y los toques van en el `Modifier`, y ahí **el orden cambia el resultado**, porque cada modificador se aplica sobre el anterior:

```kotlin
// El fondo cubre también el espacio
Text("Hola", Modifier.background(Color.Yellow).padding(16.dp))

// El fondo solo cubre el texto
Text("Hola", Modifier.padding(16.dp).background(Color.Yellow))
```

![Con background antes de padding el color llena toda la caja; con padding antes de background solo pinta detrás del texto](/blog/android-jetpack-compose-modificadores.webp)

Para listas largas está `LazyColumn`, que solo compone lo que se ve. La de hábitos es así:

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

**No te olvides de `key`.** Sin ella, Compose reconoce cada elemento por su posición, y si borras uno del medio, los de abajo pueden perder su estado ([documentación](https://developer.android.com/develop/ui/compose/lists)).

## Navegación entre pantallas

Desde Navigation 2.8, cada pantalla puede ser una clase de Kotlin en vez de un texto. En MTCQuiz lo uso así:

```kotlin
@Serializable
data class DetailScreenRoute(val categoryId: String)

// Para ir a la pantalla
navController.navigate(DetailScreenRoute(categoryId = categoryId))

// Para leer el argumento
composable<DetailScreenRoute> { entry ->
    val route = entry.toRoute<DetailScreenRoute>()
}
```

**Si falta un argumento, el proyecto no compila.** AnimeQuote todavía usa rutas de texto, como `"home?quoteId=$id"`, y ahí tuve que codificar los IDs a mano: uno con un `&` partía la ruta en dos. *Si usas esta librería, empieza con las clases.*

En Rendi, que es más nueva, uso [Navigation 3](https://developer.android.com/guide/navigation/navigation-3), una librería pensada para Compose y [estable desde noviembre de 2025](https://developer.android.com/jetpack/androidx/releases/navigation3). Ahí **la pila de pantallas es una lista que manejas tú**, como cualquier otro estado, y `NavDisplay` muestra la última.

## Tres errores que cometí con Compose

### Configurar un objeto en cada recomposición

En la portada de MTCQuiz creaba el banner de AdMob así:

```kotlin
val adView = remember { AdView(context) }
adView.adUnitId = bannerAdId
```

El `remember` estaba bien, pero la segunda línea quedó afuera y **se ejecutaba en cada recomposición**. El SDK de anuncios solo acepta ese ID una vez, así que la app se cerraba. Lo arreglé metiendo la configuración dentro de `remember` y la carga en un `LaunchedEffect`:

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

Una función composable puede ejecutarse muchas veces, [hasta en cada cuadro de una animación](https://developer.android.com/develop/ui/compose/mental-model). Lo que deba pasar una sola vez va en un efecto.

### Definir solo algunos colores del tema

En AnimeQuote puse mis morados en `darkColorScheme` y dejé varios colores sin definir. Los interruptores apagados y el fondo de los paneles inferiores salían en un gris morado que no era mío. **Material rellena con sus colores lo que no defines**, y no avisa. Tuve que agregar los que usan esos componentes:

```kotlin
private val AppColorScheme = darkColorScheme(
    primary = AccentPurple,
    surface = SurfaceDark,
    surfaceContainerLow = SurfaceDark,                 // paneles inferiores
    surfaceContainerHighest = SurfaceContainerHighest, // interruptor apagado
    // ...
)
```

### Olvidar el `weight` en una fila

En el detalle de un hábito, el botón de cerrar desaparecía cuando la descripción era larga: el texto se quedaba con todo el ancho y empujaba el botón fuera de la pantalla. Se arregló con una línea:

```kotlin
Row(horizontalArrangement = Arrangement.SpaceBetween) {
    Row(Modifier.weight(1f)) { /* ícono y textos */ }
    IconButton(onClick = onNavigateBack) { /* cerrar */ }
}
```

*Prueba siempre con un texto largo; con "Leer" todo entra.*

## ¿Vale la pena si tu app usa XML?

Sí, y no hay que reescribirla. Google [recomienda](https://developer.android.com/develop/ui/compose/migrate/strategy) **migrar de a pocos**: haz en Compose las pantallas nuevas, junta los componentes que se repiten y después cambia las antiguas una por una. Con `ComposeView` pones Compose dentro de una pantalla de XML, y con `AndroidView` haces lo contrario. Así muestro el banner de AdMob, que sigue siendo una View.

Si además piensas en iPhone, lo que aprendas te sirve con Compose Multiplatform. En Rendi uso las mismas funciones `@Composable` en Android y iOS, sobre un proyecto de [Kotlin Multiplatform](/blog/kotlin-multiplatform).

## Por dónde empezar

Crea un proyecto con *Empty Activity* y haz una lista de tareas: un `LazyColumn` con `key`, un botón para agregar y el estado en un `ViewModel`. Con eso practicas casi todo lo de este post. Después sigue con [MVVM](/blog/android-mvvm) para ordenar el código y con [testing](/blog/android-testing) para probar tus pantallas.
