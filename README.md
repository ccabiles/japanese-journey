# Tちゃんと よもう

A Japanese reading adventure for young readers: short stories, songs, kana, kanji and number games along a path. Plain HTML, CSS and JavaScript with no build step.

- `data.js`: stories, songs, words, kana, kanji, conversations, signs, badges and the order of the path
- `art.js`: drawings of the characters and scenes
- `app.js`: screens, games, sound and saved progress
- `music.js`: background tunes and sound effects, all made in the browser
- `map.js`: the 47 prefectures. Shapes: [@svg-maps/japan](https://github.com/VictorCazanave/svg-maps), based on [MapSVG](https://mapsvg.com/maps/japan), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified and partly rearranged
- `voice/`: every spoken line, recorded with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), voice Alpha (`jf_alpha`). `index.json` gives each line's pack, start and length
- `img/`: 3D pictures (`.webp`) from Microsoft's [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT License (see `img/LICENSE-fluent-emoji.txt`), and our own drawings (`.svg`)

Progress and family voice recordings stay in the browser that made them.
