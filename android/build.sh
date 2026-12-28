#!/usr/bin/env bash
# Builds and signs Wobbleton.apk. Usage: android/build.sh [debug]
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-$HOME/Android/Sdk}; BT=$SDK/build-tools/35.0.0; JAR=$SDK/platforms/android-35/android.jar
export JAVA_HOME=${JDK:-$(ls -d ~/.jdks/jdk-21* | head -1)}; export PATH=$JAVA_HOME/bin:$PATH
B=$(mktemp -d); trap 'rm -rf "$B"' EXIT
OUT=../Wobbleton.apk; DBG=(); [ "${1:-}" = debug ] && { DBG=(--debug-mode); OUT=../Wobbleton-debug.apk; }
KEY=wobbleton.keystore   # Keep this file: updates must be signed with the same key.
[ -f $KEY ] || keytool -genkeypair -keystore $KEY -storepass wobbleton -keypass wobbleton -alias w -keyalg RSA -keysize 2048 -validity 20000 -dname CN=Wobbleton 2>/dev/null
"$BT/aapt2" compile --dir res -o "$B/res.zip"
"$BT/aapt2" link "${DBG[@]}" -o "$B/a.apk" -I "$JAR" --manifest AndroidManifest.xml -A ../web --min-sdk-version 22 --target-sdk-version 30 --version-code "${VERSION:-1}" --version-name "1.${VERSION:-1}" -0 mp3 -0 png "$B/res.zip"
mkdir "$B/cls"; javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$JAR" -cp "$JAR" -d "$B/cls" src/app/wobbleton/Main.java
"$BT/d8" --release --min-api 22 --lib "$JAR" --output "$B" $(find "$B/cls" -name '*.class')
(cd "$B" && zip -q a.apk classes.dex)
"$BT/zipalign" -f 4 "$B/a.apk" "$B/b.apk"
"$BT/apksigner" sign --ks $KEY --ks-pass pass:wobbleton --out "$OUT" "$B/b.apk"
"$BT/apksigner" verify "$OUT" && ls -lh "$OUT"
