'use strict';
/* The Day the Machine Stopped: a science quest. Rows as in tales2.js. The habit in every chapter: guess, test, look, try again.
   All voices are made on this computer (tools/voice_local.py). The narrator here is n, a new voice. */
Object.assign(WHO, { n: ['', ''], j: ['Juno', 'juno'], c: ['Cog', 'cog'], t: ['Tik', 'tik'], u: ['Rumbo', 'rumbo'], g: ['Magna', 'magna'], p: ['Sprig', 'sprig'], l: ['Light Spark', 'sunspark'], f: ['Push Spark', 'pushspark'], w: ['Water Spark', 'dropspark'], i: ['Life Spark', 'leafspark'], e: ['Zap Spark', 'zapspark'], o: ['Sound Spark', 'songspark'] });
QUEST.machine = ['Machine Quest', `
# The Day the Machine Stopped | gearwheel
@ engine | juno .3; cog .64 <
n: Deep under the town of Wobbleton, there was a great machine.
n: It warmed the baths, and lit the lamps, and turned the merry-go-round. And it never stopped humming.
c: Good morning, Juno! Listen to that hum. Sixty years, and never a cough.
j: How does it work, Cog? What is inside? Can I look? Can I touch it?
c: Ha! Four questions before breakfast. You are a real scientist.
n: And then, the hum went lower. And lower. And stopped.
@ enginedark | juno .3 worry; cog .64 < sad | dark
c: Oh dear. In sixty years, it has never been this quiet.
j: Is it broken?
c: It runs on six sparks. Light, push, water, life, zap and sound. All six have gone out!
j: Then somebody must go inside, and wake them up.
c: Inside? The doors are as small as a button!
> gone 0 0
@ enginedark | juno .3; cog .64 < | dark sparkle
c: But I do have this. My shrinking whistle. It has not been used since I lost my hat.
j: Will it work?
c: I do not know. What do we do when we do not know?
j: We guess. Then we test it. Then we look what happens!
= c: What do you think will happen? | mouse:we get small | elephant:we get big
1 j: I guess that we get small. As small as ants! Let us test it.
2 j: I guess that we get big. As big as elephants! Let us test it.
n: Cog blew the whistle. Toot! The room grew bigger, and bigger, and bigger!
@ enginedark | juno .34 cheer; cog .6 < *.9; gearwheel .85 *3 | sparkle
j: Wow! We are as small as ants! Look at the size of that wheel!
c: Now we know. That is what a test is for.
> series 0 0
@ enginedark | juno .3; cog .46; gearwheel .8 *3 | dark
? c: What do you remember? How many sparks have gone out? | 6:six | 2:two | 10:ten
n: They walked under the great wheel. And there, in the dust, was a line of tiny round footprints.
j: Cog? Somebody was here before us. Somebody very small.
n: Behind the wheel, a little light blinked. And then it was gone.
# The Hall of Mirrors | mirror
@ mirrors | juno .3; cog .5 | dark
? c: What do you remember? What did we find in the dust? | steps:footprints | coin:a coin | leaf:a leaf
n: The first hall was made of glass and mirrors. But it was dark, and very still.
j: I can not see the mirrors. I can not even see my own nose!
c: You see a thing when light jumps off it, and into your eyes. No light, no nose!
c: Science ears on! Listen for what light does when it hits a mirror.
> shade 0 0
@ mirrors | juno .26; cog .44; sunspark .8 < *.7 | dark
n: High up in a corner sat a small round spark. She was hardly glowing at all.
l: Who is there? Somebody covered my window. I cannot shine without a little light to start me.
j: There is one thin sunbeam, on the other side of the room. But it is going the wrong way.
c: Light always goes straight on. Until it hits a mirror. Then it bounces off!
> beam 0 0
@ mirrors | juno .26 cheer; cog .44; sunspark .76 < cheer | sparkle
n: The sunbeam bounced once. It bounced twice. And it landed right on the little spark.
l: Oh! That tickles! I am warm! I am bright! I am back!
n: And the whole hall filled with colours. Red, and orange, and yellow, and green, and blue.
j: Where did the colours come from? The light was white!
l: They were inside all the time. White light is all the colours, holding hands.
= l: What shall we paint with light? | flower:a flower | fish:a fish
1 n: A big flower of light opened on the wall. Its middle was as gold as honey.
1 j: I want to smell it! Oh. It smells of wall.
2 n: A big fish of light swam along the wall. It swam right over Cog's bald head.
2 c: Hee hee! There is a fish on my head, and I am not even wet.
> pattern 0 0
@ mirrors | juno .26; cog .44; sunspark .74 < cheer | sparkle
? c: Science question! What does light do when it hits a mirror? | ball:it bounces off | bed:it falls asleep | cake:it eats cake
j: One spark is awake. But who covered the window?
l: I only heard feet. Tik, tik, tik. Very small, and very quick.
n: And under the window lay a tiny screw. It was still warm.
# The Door That Would Not Move | lever
@ ramps | juno .3; cog .48; gearwheel .84 *3.4
? c: What do you remember? What did we find under the window? | nail:a tiny screw | key:a key | sock:a sock
n: The next hall was full of ropes and ramps. And in the middle, a giant wheel blocked the way.
j: I will push it! Hnnng! It did not move. Not even a little bit.
c: A push is called a force. That wheel needs a bigger force than one Juno.
n: Something shuffled behind a box.
j: Hello? You can come out. We do not bite. Cog has not even got all his teeth.
@ ramps | juno .3; cog .16; tik .62 < 
n: Out came a tiny robot. He looked like a teapot with a very big worry.
t: My name is Tik. I live behind the big wheel. Are you very loud people?
j: Sometimes. But I can be quiet, too. Look. This is my quiet voice.
c: Science ears on! Listen for the trick that makes a small push strong.
t: If you want to lift something heavy, you need a long stick. I think.
c: A lever! The robot is right. Push far from the middle, and a small push turns into a big one!
> lever 0 0
@ ramps | juno .3 cheer; cog .16; tik .62 < cheer | sparkle
j: It moved! I lifted a wheel that is a hundred times bigger than me!
t: I liked that. It was strong, but it was not loud.
= j: How should we get over the ramp? | bat:roll a ball first | feather:blow a feather
1 n: They let a ball roll down. It rolled and rolled, all the way across the hall.
1 j: The higher it starts, the farther it goes. Let us try it again!
2 n: Juno blew as hard as she could. The feather went up, and landed on Tik's nose.
2 t: A, a, atchoo! That was a very small push. But I felt it.
> ramp 0 0
@ ramps | juno .3; cog .16; tik .5; pushspark .8 < *.8
n: At the bottom of the last ramp sat a red spark. He was pushing at the wall, and nothing happened.
f: I push and I push! But I have lost my push! Who took it?
? c: Science question! Where do you push a lever, to make it strong? | >:far from the middle | gearwheel:in the middle | ^:in the air
n: Tik looked at his feet. He did not say anything at all.
t: Maybe it was a mouse.
j: A mouse with round feet?
# The Cheeky Magnet | magna
@ ramps | juno .26; cog .42; tik .58; magna .84 <
? c: What do you remember? What does Tik look like? | tik:a teapot | robot:a big robot | fish:a fish
g: Ha! Got it! Got it! I have got the push!
n: On top of a box stood a red magnet. She had a spanner, two spoons, and Cog's oil can.
c: Give me back my oil can, you cheeky magnet!
g: I did not steal it. It jumped on me! Things just love me. Well. Some things.
c: Science ears on! Listen for the kind of things that a magnet can pull.
j: Why some things? What does she pull, and what does she not pull? Let us test it!
> magnet 0 0
@ ramps | juno .26; cog .42; tik .58; magna .84 < cheer
j: She pulls the clip, and the nail. But not the sock, and not the duck.
c: She pulls iron things. Iron, and steel. Not wood, not cloth, not rubber.
g: And not gold! I tried it on a ring once. It just sat there. So rude.
= g: Shall I show you my best trick? | nail:pull through paper | spoon:make a long chain
1 n: Magna held a nail under a sheet of paper. And the nail danced on the other side!
1 j: The pull goes right through the paper! Do it again!
2 n: One nail stuck to Magna. A second nail stuck to the first. And a third one to the second!
2 c: The nails turn into little magnets, for as long as they hold on. Clever!
g: And if another magnet comes the wrong way round, then we push each other away.
j: A push without touching? That is just what the spark has lost!
> odd 0 0
@ ramps | juno .26; magna .8 <; pushspark .54 cheer; tik .4 | sparkle
n: Magna turned around. And whoosh! She pushed the magic push right back to the red spark.
f: Ha! I have it! I am pushy again! Who wants a race? Who wants to wrestle?
t: Not so loud, please.
n: And Tik put both his little hands over his ears.
> memory 0 0
@ ramps | juno .3; cog .48; tik .66; magna .86 < 
? c: Science question! What can a magnet pull? | clip:iron things | sock:socks | leaf:leaves
g: Take me with you! It is boring here. Even the spoons are asleep.
n: So then there were four of them. But when they opened the next door, their breath turned to clouds.
c: Brr! This was the warm water hall. Who has turned off the heat?
# The Frozen Pipes | icecube
@ icepipes | juno .24; cog .42; tik .58; magna .8 <
? c: What do you remember? What does Magna love to pull? | nail:iron | leaf:leaves | cake:cake
n: All the pipes were frozen. Ice hung from the roof like long white teeth.
j: Whoa! It is slippery! My boots are going on holiday without me!
c: Science ears on! Water can be three things. Listen for all three of them.
c: When water is very cold, it goes hard. That is ice.
c: When it is warm, it runs and splashes. That is water, as we know it.
c: And when it is very hot, it floats away as steam.
j: Ice, water and steam. Three coats for the same friend!
> states 0 0
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 *.8 <
n: In the middle of the hall, inside a block of ice, somebody was knocking.
w: Hello? It is me, the water spark! I am a bit stiff today!
g: I will pull her out! Hnnng! No. She is not made of iron.
= j: How can we melt the ice? | sun:warm it up | hammer:hit it hard
1 j: I guess that warm works. Light Spark, can you help us from up there?
1 n: A warm beam came through the wall. Drip. Drip. Drip, went the ice.
2 j: I guess that hitting works. Tap, tap, tap! Oh. Now it is many small ices.
2 n: They were still frozen. So they tried something warm. Drip. Drip. Drip, went the ice.
j: Which things melt when they get warm? And which do not?
> matter 0 0
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 cheer < | bubbles
n: Splash! Out jumped the water spark, and she hugged everybody. Now everybody was wet.
w: I was ice for one whole day! I could not even wiggle a toe!
t: Did it hurt?
w: No. But it was lonely. Nobody can hear you very well through ice.
n: Tik's little light went dim. A drop ran down his face. It was only ice water. Or maybe it was not.
> jars 0 0
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 <
? c: Science question! What is steam? | cloud:very hot water | p-crystal:very cold water | sock:a wet sock
j: Three sparks! But who made it so cold in here?
w: Somebody closed the big warm tap. I saw a bent antenna, with a little lamp on it.
n: Everybody looked at Tik. But Tik was looking at the floor.
# The Upside Down Rain | icecube
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 < | bubbles
? c: What do you remember? What did the water spark see? | tik:a bent antenna | hat:a hat | cat:a cat
n: Now the ice was melting. Drip, drip, splash! The water came up to their knees.
g: Help! I am getting rusty! I do not want to be a brown magnet!
j: We need a boat! What floats, and what sinks? Quick, let us test!
> sink 0 0
@ icepipes | juno .24; cog .42; tik .58; magna .8 < | bubbles
c: Big things can float, if they hold a lot of air. Little stones just go down, plop.
j: So we need something wide, and empty inside. Like Cog's hat!
c: My hat? Again?
c: Science ears on! Listen for where the water goes when the sun warms it.
n: They all climbed in. And the warm light made the water steam. Up, up, up it went.
w: Watch! When I get warm, I fly up. When I get cold, I come down as rain.
> states 0 1
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 < cheer | rain
n: High up under the cold roof, the steam turned back into drops. And it rained, inside!
j: It is the same water! Up as steam, and down as rain. Round, and round, and round.
= w: What should I make for you? | cloud:a small cloud | p-crystal:a snowflake
1 n: A tiny cloud floated over to Tik. It rained on his head, but only a little bit.
1 t: Hee hee! That tickles. It is a very quiet cloud.
2 n: A snowflake landed on Tik's hand. It had six points, like a star.
2 t: It is so pretty. And it makes no noise at all.
> pattern 0 0
@ icepipes | juno .24; cog .42; tik .58; dropspark .8 < cheer | sparkle
? c: Science question! Where does the water go when it gets warm? | ^:up into the air | sock:into a sock | bed:to bed
j: Tik? You like quiet things, don't you?
t: Yes. Loud things make my head go all crackly.
n: Juno wanted to ask one more question. But then she smelled something. Dry leaves.
# The Sleeping Garden | sprig
@ greenhouse | juno .24; cog .42; tik .58; sprig .82 < sad
? c: What do you remember? What does Tik like? | bed:quiet things | drum:loud things | hammer:hard things
n: The glass garden was all brown. In the last pot, one small seedling was still awake.
p: Water. Please. Or is it light that I need? I forget. I am only three days old.
j: Do not worry, little one. We will find out what you need.
c: Science ears on! Listen for how we make a test that is fair.
c: Take three pots. Change only one thing. Then you know what made the difference.
j: Only one thing! If I change two things, I will not know which one did it.
> grow 0 0
@ greenhouse | juno .24; cog .42; sprig .62 cheer; tik .82 <
n: The pot with water and light grew tall. The dark one went pale. The dry one went flop.
p: I need both! Water and light! Now I remember. And a bit of air, please.
j: And how about cake?
p: No, thank you. I make my own food, out of light. I am a leaf. It is what we do.
= p: Will you do something for me? | bell:sing to me | silver:give me a drink
1 n: Juno sang a song about a snail. The seedling did not grow, but it danced.
1 c: Does singing help a plant? What a good question. We could test it!
2 n: Tik took the spoon, and gave it a drink. He did it so gently that not one drop fell.
2 p: You are a good gardener, little teapot.
> plant 0 1
@ greenhouse | juno .24; cog .42; sprig .62 cheer; tik .82 < cheer | sparkle
? c: Science question! In a fair test, how many things do you change? | 1:only one | 5:five | 10:ten
n: Green leaves came out, all over the garden. But the life spark was nowhere to be seen.
p: He is sleeping under the big root. He was sad, because somebody closed the curtains.
t: I did not know that plants need light. I really did not know.
j: What did you say, Tik?
t: Nothing. I said nothing.
# The Smallest Forest | bee
@ greenhouse | juno .24; cog .42; sprig .6; tik .8 <
? c: What do you remember? What does a plant need? | sun:light and water | cake:cake and milk | shoe:new shoes
n: They went down between the roots. For somebody as small as an ant, grass is a forest.
j: Look at that ant! She is as tall as a horse! Good morning, madam!
c: Science ears on! Count the legs. An insect always has six of them.
> tracks 0 0
@ greenhouse | juno .24; cog .42; sprig .6; tik .8 < | leaves
j: The ant has six legs. The bee has six legs. The spider has eight. So a spider is not an insect!
n: The bee flew from flower to flower. And yellow dust stuck to her tummy.
p: She is carrying my dust to the next flower. That is how we make seeds. She is our post lady!
= j: Who shall we follow? | bee:the bee | snail:the snail
1 n: They followed the bee. She danced in a circle, to tell her sisters where the flowers are.
1 j: She is drawing a map with her bottom!
2 n: They followed the snail. It took a very, very, very long time.
2 g: I have seen spoons that are faster.
> maze 0 0
@ greenhouse | juno .24; leafspark .56 *.8; tik .4; sprig .78 < | sparkle
n: Under the biggest root lay the life spark. He had a leaf for a blanket.
i: Is it morning? Somebody closed the curtains, so I thought that it was night.
j: It is morning now. Look! Everything is green, and everybody is hungry.
i: Then up I get! Up, roots! Up, leaves! Up, worms! Not you, moles. You can sleep.
> build 0 1
@ greenhouse | juno .24; cog .4; leafspark .58 cheer; tik .8 < | sparkle
? c: Science question! How many legs has an insect? | 6:six | 2:two | 8:eight
n: Four sparks were awake. Only two were left.
n: But when they looked around, somebody was missing. The little teapot robot was gone.
j: Tik? Tik! Where are you?
n: And far away in the dark, they heard a very small sound. Somebody was crying.
# The Giant in the Dark | battery
@ wires | juno .26; cog .44; magna .62; rumbo .86 < *1.25 | dark
? c: What do you remember? Who is missing? | tik:Tik | cog:Cog | bee:the bee
n: The next hall was as dark as a pocket. And in the middle stood a giant.
g: Aaah! A monster! Take Cog! He is old!
c: Charming. That is no monster. That is Rumbo. He has been asleep for years.
j: He has a window in his chest. And it is empty. He needs a spark!
c: Science ears on! Electricity runs in a circle. If there is a gap, it stops.
j: So we have to close the gap. But with what? Let us test things!
> circuit 0 0
@ wires | juno .26 cheer; cog .44; zapspark .66 cheer; rumbo .86 < *1.25 | sparkle
e: Zap! Crackle! Thank you! I was stuck in front of that gap for ages!
n: The spark jumped! It fizzed, it crackled, and up it went, right into Rumbo's window.
= j: What should we say to Rumbo? | bell:Good morning! | bed:Sorry to wake you!
1 u: Good. Morning. Is it. Tuesday?
1 j: It is Thursday. But a very nice one.
2 u: No. Problem. Rumbo. Had. A long. Nap.
2 g: He talks like a very slow train.
@ wires | juno .26; cog .44; rumbo .76 < cheer *1.25; zapspark .6 ^160 cheer
n: Rumbo stood up. He was as tall as a teapot on top of a teapot on top of a teapot.
u: Where. Is. My. Little. Brother?
j: Your brother? Who is your brother?
u: Small. Round. Shy. Tik.
> shapes 0 1
@ wires | juno .26; cog .44; rumbo .76 < *1.25 | dark
? c: Science question! What stops electricity? | gap:a gap | drum:a drum | bee:a bee
n: Then Rumbo told them a story. He told it slowly, so it took a while.
u: Machine. Got. Louder. Every. Year. Tik. Has. Small. Ears. It. Hurts. Him.
j: Oh. Oh, Tik. It was never a mouse.
# The One Who Was Hiding | headset
@ enginedark | juno .3; cog .16; tik .72 < sad *.9 | dark
? c: What do you remember? Who is Tik's big brother? | rumbo:Rumbo | cog:Cog | magna:Magna
n: They found him behind the great wheel. He was so small that they nearly walked past him.
t: Please do not turn it on. It is so loud. I am scared.
j: Tik. Was it you? Did you put out the sparks?
t: Yes. I only wanted it to be quiet. Only for one day. I did not know that things would freeze.
t: I did not know that the plants would get sad. I am sorry. I am so sorry.
n: Nobody was angry. It is hard to be angry with a crying teapot.
> steps 2 0
@ enginedark | juno .5; cog .16; tik .72 < 
j: Why did you not tell us?
t: Nobody ever asked me why I was hiding.
j: Then I am asking now. What does the noise feel like?
t: Like a hundred spoons falling down the stairs. Inside my head. All day long.
= j: What does Tik need now? | ui-heart:a hug | ui-ear:somebody to listen
1 n: Juno gave him a hug. She was careful, because of the antenna.
1 t: You are warm. Like a good engine.
2 n: So Juno sat down next to him, and listened. She did not say one word.
2 t: Thank you. That was the best quiet of all.
c: Sixty years I have looked after this machine. And I never asked if it was too loud for you.
c: I am sorry too, Tik. A good keeper should keep everybody safe.
@ enginedark | juno .34; cog .16; tik .54; rumbo .82 < *1.2
j: The town needs the machine. And Tik needs it quiet. Can we do both?
c: Science ears on! Listen for what sound really is. Then we can fix it.
c: Sound is a wobble. A thing wobbles, the air wobbles, and then your ear wobbles.
j: So if we stop the wobble, we stop the noise! What is soft, and stops a wobble?
> listen 0 1
@ enginedark | juno .34 cheer; cog .16; tik .54; headset .74 *1.3 | sparkle
n: They tried a tin lid. Much too clangy! They tried a wooden spoon. Still too noisy.
n: And then Juno took off her two woolly socks. Soft, thick, warm, stripy socks.
? c: Science question! What is sound? | bell:a wobble | cake:a cake | rock:a stone
t: Oh. Oh! It is quiet. But I can still hear you. How did you do that?
j: I tested it! Wool is full of tiny holes. The wobble gets lost in there.
t: Then I want to help. I know where the last spark is. I hid him. I will show you.
# The Hall of Sounds | songspark
@ organ | juno .26; cog .42; tik .58; rumbo .84 < *1.1
? c: What do you remember? What makes sound? | bell:a wobble | sun:the sun | milk:milk
n: The last hall was full of golden pipes. Some were as short as a finger. Some were as tall as a tower.
t: He is in the longest pipe. I put a sock in it. I am sorry about that.
c: Science ears on! Which pipe sings low, the long one or the short one?
> pipes 0 0
@ organ | juno .26; cog .42; tik .58; songspark .8 < cheer | sparkle
n: Pop! Out flew the sock, and out flew the sound spark, singing at the top of his voice.
o: La la la! I have been singing into a sock for three days! It tasted of foot!
j: Shh! Softly, please. Our friend has small ears.
o: Oh! I can sing softly. Listen. This is my moonlight voice.
n: And he sang so quietly that you could hear the dust dance.
> echo 1 0
@ organ | juno .26; cog .42; tik .58; songspark .8 < cheer
t: That is beautiful. I did not know that sound can be soft.
= o: Which song shall we sing? | bed:a sleepy song | drum:a marching song
1 n: They sang a sleepy song. Rumbo nearly went back to bed.
1 u: Rumbo. Is. Not. Zzz.
2 n: They sang a marching song. But on tiptoe, and in a whisper.
2 g: Left, right! Left, right! Who has stolen my left foot?
j: Long pipes wobble slowly. That makes a low sound. Short pipes wobble fast. That makes a high one.
o: You are a clever ant.
j: I am a girl! I am only small today.
> pipes 1 1
@ organ | juno .26; cog .42; tik .58; songspark .8 < cheer | sparkle
? c: Science question! Which pipe makes a low sound? | organpipe:the long one | p-flute:the short one | sock:the sock
c: Six sparks! All six are awake! Now, to the heart of the machine!
n: But Tik stood still. His little lamp was blinking very fast.
t: What if it is too loud again?
j: Then we will stop it, and think again. I promise.
# The Quiet Machine | medal
@ enginedark | juno .22; cog .38; tik .54; rumbo .84 < *1.2 | dark
? c: What do you remember? What did Tik put in the pipe? | sock:a sock | fish:a fish | key:a key
n: They stood in front of the heart of the machine. It was dark, and cold, and very big.
j: Everybody has a job. Cog has the oil. Magna holds the screws. Rumbo pushes.
j: And Tik is the boss of quiet. If it is too loud, he lifts his hand, and we stop.
t: Me? The boss?
> steps 3 1
? c: Who bounces off mirrors? | sunspark:Light | dropspark:Water | leafspark:Life
? c: Who can be ice, water and steam? | dropspark:Water | zapspark:Zap | songspark:Sound
? c: Who runs in a circle, and hates gaps? | zapspark:Zap | sunspark:Light | pushspark:Push
@ enginedark | sunspark .1 *.8; pushspark .25 *.8; dropspark .4 *.8; leafspark .56 *.8; zapspark .72 *.8; songspark .88 *.8 | sparkle
n: And one by one, the sparks jumped in. Light! Push! Water! Life! Zap! Sound!
> beam 1 1
@ engine | juno .22; cog .38; tik .54 worry; gearwheel .8 *3.2 | shake
n: The great wheel creaked. It groaned. And then it turned. Clank! Clang! Bang!
n: Tik lifted his hand. And everybody stopped. At once.
j: Too loud. All right, team. We guess, we test, we look, and we try again. What needs more wool?
= j: What shall we wrap in wool? | gearwheel:the big wheel | organpipe:the noisy pipes
1 n: They wrapped the big wheel in wool. It looked like a giant with a scarf.
1 g: It looks like Cog's bottom in winter.
2 n: They wrapped the noisy pipes in wool. They looked like stripy snakes in pyjamas.
2 g: I want pyjamas, too!
> lever 1 1
@ engine | juno .22; cog .38; tik .54; rumbo .84 < *1.2 | sparkle
n: And then, very softly, the machine began to hum. Not a roar. A purr, like a big, happy cat.
t: I did it! I did it! I made the light come on! And it does not hurt!
@ engine | juno .2 cheer; cog .36 cheer; tik .52 cheer; magna .68 cheer; rumbo .87 < cheer *1.1 | sparkle
n: Up in the town, the lamps came on. The baths got warm. The merry-go-round went round.
c: Tik, will you be the new keeper of quiet? With your own hat?
t: Can it be a woolly hat?
c: It can be the woolliest hat in the world.
? c: The last science question. What do we do when we do not know? | l-flask:guess and test | bed:go to bed | ui-lock:give up
@ engine | juno .34; cog .62 < | sparkle
n: Toot! The whistle blew, and they were big again. But sometimes, Juno puts her ear to the wall.
j: Good night, Tik. Good night, sparks.
n: And if you are very quiet, you can hear it. Hmmmm. That is the machine, saying good night to you.
`];
STEPS_OF.push(
  [[['sunspark', 'Light woke up.'], ['magna', 'We met Magna.'], ['icecube', 'The ice melted.']], [['sprig', 'The seedling grew.'], ['rumbo', 'Rumbo woke up.'], ['tik', 'We found Tik.']]],
  [[['mirror', 'We used a mirror.'], ['lever', 'We used a lever.'], ['battery', 'We closed the gap.']], [['bed', 'Tik wanted quiet.'], ['sock', 'Juno used her socks.'], ['headset', 'Now it is soft.']]]);
