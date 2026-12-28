"""Test lines for local voices: new characters of the science quest. who -> (voice, a neutral sentence); lines: (who, how, text, strength for Chatterbox)."""
CAST = dict(
 narrator=('A warm woman storyteller in her thirties reading a bedtime adventure to small children, clear, lively, medium pace', 'Deep under the town, there was a great machine, and it never stopped humming.'),
 juno=('A bright, curious seven year old girl, energetic, clear British English', 'I am Juno, and I like to find out how things work.'),
 tik=('A tiny, shy little robot with a high, soft, slightly nasal childlike voice', 'My name is Tik. I live behind the big wheel.'),
 cog=('A kind, very old man with a deep, slow, slightly raspy voice, like a grandfather', 'I have looked after this machine for sixty years.'))
LINES = [
 ('narrator', 'calm, then full of mystery, almost whispering', 'Every night, the great machine hummed. But tonight, there was no sound at all.', .5),
 ('juno', 'amazed and thrilled, breathless', 'Wow! We are as small as ants! Look at the size of that wheel!', .8),
 ('tik', 'terrified, trembling, whispering', 'Please do not turn it on. It is so loud. I am scared.', .8),
 ('cog', 'worried and sad, sighing', 'Oh dear. In sixty years, it has never been this quiet.', .6),
 ('juno', 'gentle and kind, comforting a frightened friend', 'It is all right to be scared. I will hold your hand.', .5),
 ('narrator', 'very excited, building up fast', 'The spark jumped! It fizzed, it crackled, and up it went!', .8),
 ('tik', 'bursting with joy, giggling', 'I did it! I did it! I made the light come on!', .9),
 ('juno', 'laughing hard, silly', 'Ha ha ha! The magnet has stolen your hat, Cog!', .9),
 ('cog', 'grumpy but funny', 'Give me back my hat, you cheeky magnet!', .8),
 ('tik', 'sad and lonely, close to tears', 'Nobody ever asked me why I was hiding.', .7)]
