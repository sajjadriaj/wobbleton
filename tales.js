'use strict';
/* Story mode: the words. Two quests, ten chapters each.
   # chapter title | the prize            @ place | who is there | effects
   X: a spoken line (X = who speaks)      > game  number  level (0 easy, 1 medium, 2 hard)
   Cast: name place(0..1), then any of: <  (looks left)  >.6 (moves there)  ^200 (higher)  *1.3 (bigger)  cheer sad float sit sleep wave
   New or changed lines need recording: OUT=$PWD/voice-new python3 tools/voice_el.py */
const WHO = { N: ['', ''], A: ['Nila', 'nila'], M: ['Moss', 'moss'], P: ['Pip', 'pip'], L: ['Luma', 'luma'], B: ['Bolt', 'bolt'], W: ['Boom', 'boom'], F: ['Fizz', 'fizz'], K: ['Keeper', 'keeper'], X: ['Murk', 'murk'], R: ['Rafi', 'rafi'], T: ['Tamu', 'tamu'], Y: ['Momo', 'momo'], O: ['Olo', 'olo'], Q: ['Queen Bina', 'bina'], C: ['Kumi', 'kumi'], H: ['Hati', 'hati'], D: ['Dolly', 'dolly'] };
const QUEST = { star: ['Star Quest', `
# The Night the Stars Went Out | ship
@ night | nila .34; moss .62
N: Every night, Nila and Moss sat on the hill and counted the stars.
M: Ninety-eight, ninety-nine, one hundred!
A: You counted that one twice, Moss.
N: Then something strange happened. One star blinked, and went out.
A: Did you see that? There goes another one!
N: Pop. Pop. Pop. One by one, the stars went dark.
M: Hey! Who turned off the sky?
A: It is so dark. Help me find our torch, our map and our boots!
> seek 0 0
@ night | nila .24; moss .42; pip .74 < ^150 worry
N: Whoosh! Something bright came tumbling down. It was Pip, the little comet!
P: Nila! Moss! The Star Lighthouse has gone dark!
A: What is the Star Lighthouse?
P: It lights up every star in the sky. It burns with eight star seeds, and they are gone!
P: A big shadow came. The seeds flew away, all over space!
A: Then we will find them. All eight of them.
M: Before breakfast, or after breakfast?
A: Before breakfast, Moss! Quick, the Mumbles will help us load the rocket.
> rocket 0 0
@ night | rocket .72; nila .2; moss .36 cheer; pip .5 ^240
N: The rocket was full of food, and maps, and forty clean socks.
M: Why forty socks? Frogs do not wear socks.
A: Space is very cold, Moss. You will see.
P: The door needs a secret pattern. Can you see what comes next?
> pattern 0 0
@ night | rocket .5; nila .22 wave; pip .8 ^260
A: Seat belts on! Helmets on! Moss, are you ready?
M: Ready! My tummy is ready too. It is doing flips.
N: Three, two, one. Up went the rocket, into the dark, dark sky.
P: Watch out for the space rocks! Follow me!
> fly 0 0
@ space | ship .3>.62 ^170; pip .84 ^300 cheer
N: They flew past the clouds, and past the last drop of blue sky.
A: Look back, Moss. That little blue ball is our home.
M: It looks like a marble. A marble with my bed on it.
P: I can feel the first star seed! It is on the Moon.
N: But far behind them, in the dark, a shadow was watching.
# The Moon Moth | seed
@ moon | nila .3; moss .55 float; pip .78 ^230
N: Bump! The rocket landed on the Moon.
N: There was no wind, and no sound at all.
M: Nila, look at me! I jumped as high as a house!
A: The Moon pulls you down very softly. That pull is called gravity.
M: I love gravity. I mean, I love not much gravity!
> jump 0 0
@ moon | luma .72 < ^120; nila .24; moss .42
N: Behind a crater, something was fluttering. It was a moth, as white as milk.
L: Oh! Visitors! Nobody has come here for a very long time.
A: Hello. We are looking for a star seed. Have you seen one?
L: A golden light fell down last night. It rolled into the deep, dark crater.
L: I am afraid of the dark. A moth needs a light, you know.
M: I am a bit afraid too. We can be afraid together!
A: We can cross on the stepping stones, if we count by two.
> hop 2 0
@ moon | luma .66 < ^60; nila .26; moss .42 | dark
N: Down, down, down they went. It was darker than a pocket.
L: There are old words on the wall. I cannot read them. Can you?
> read 0 0
@ moon | luma .7 ^60; nila .3; moss .48; seed .58 ^70 | dark sparkle
A: It says, look under the big red hat. Moss, lift it up!
N: And there it was. A golden star seed, warm and humming.
M: It tickles! It is humming a song!
P: The song is a code. Play it back, and the seed will wake up.
> echo 0 0
@ moon | luma .72 < ^150 cheer; nila .26 cheer; moss .46 float; seed .57 ^210 | sparkle
N: The seed glowed so brightly that the whole crater turned gold.
L: It is beautiful. I am not afraid any more!
A: Luma, did you see who took the light from the lighthouse?
L: I saw a shadow. It was very big, but it was crying.
M: Crying? Do shadows cry?
N: Nobody knew. Nila put the first seed in her pocket.
A: One seed found. Seven more to go!
# Bolt, the Rusty Robot | seed
@ mars | nila .28; moss .46; pip .72 ^220
N: The next stop was Mars, the red planet.
M: Why is everything red? Did somebody spill the paint?
A: It is rust, Moss. There is iron in the dust, and iron goes red when it rusts.
N: Something went creak, creak, clonk behind a rock.
@ mars | bolt .7 < sad; nila .26; moss .44
B: Bee. Boo. Bolt is broken. Bolt cannot roll.
A: Oh, you poor robot! How long have you been here?
B: One hundred years. Bolt counts the sandstorms. Bolt has no friend.
M: You have friends now. Two of them, and a comet!
B: Bolt needs new parts. A circle, a square and a triangle, please.
> shapes 0 0
@ mars | bolt .66 <; nila .24; moss .4; gear .82 ^30
N: They pushed in the circle. They turned the square. Click, clack, clunk!
B: Bee boo! Bolt can move his arms. But the words in his head are mixed up.
A: Then we will fix the words, one letter at a time.
> vowel 0 0
@ mars | bolt .5>.74 cheer; nila .2; moss .36 cheer
B: Cat! Dog! Sun! Hat! Bolt can speak! Bolt can roll!
B: Bolt saw a golden light. It fell on the other side of the canyon.
M: That is a very big gap. And there is no bridge.
B: Bolt is good at bridges. Bring the planks. They must fit just right!
> bridge 0 0
@ mars | bolt .56 <; nila .24; moss .4; seed .82 ^40 | sparkle
N: Over the bridge they went. The seed was sitting in the red sand.
N: Then the wind began to blow. It blew harder and harder.
B: Sandstorm! Sandstorm! Quick, jump over the rocks and run!
> run 0 0
@ mars | bolt .7 < cheer; nila .26 cheer; moss .46 cheer
N: They ran, and they rolled, and they jumped into the rocket, just in time.
A: Bolt, come with us! We could use a good robot.
B: Bolt has waited one hundred years to hear that.
M: Is he crying? No, wait. It is only oil.
N: So then there were four. And two star seeds, shining in the dark.
# The River of Rocks | seed
@ space | ship .5 ^170; pip .8 ^300
N: Past Mars, there is a river. But it is not made of water.
P: This is the asteroid belt. Thousands and thousands of space rocks!
M: Are they friendly rocks?
B: Rocks have no feelings. Bolt has checked.
A: Hold on tight. We are going right through the middle!
> fly 0 1
@ belt | nila .24; bolt .42; moss .6 float
N: Clonk! One rock hit the rocket, and the engine went quiet.
A: We have to stop here, on this big rock, and mend it.
B: Bolt needs all the small screws. They must be shared between the engines.
> share 0 0
@ belt | nila .22; bolt .4; moss .58 float; rock .84 ^40
M: While you mend it, I will have a little rest on this bumpy rock.
N: The bumpy rock opened one eye. Well, it was not really an eye.
M: Aaah! Oh. It is a shiny crystal. The rock is full of them!
A: Rocks like this are very old. Older than the oldest dinosaur.
P: Some of the crystals are twins. Can you find the pairs?
> memory 0 0
@ belt | nila .24; bolt .42; moss .6 cheer; seed .8 ^90 | sparkle
N: When the last pair clicked, the big rock cracked open like an egg.
N: And in the middle sat star seed number three!
M: I found it! With my bottom! I am a genius.
B: Engine is ready. But there are more rocks. Please count while we fly.
> dash 5 0
@ space | ship .3>.7 ^170; pip .86 ^290 cheer
N: Zoom! Out they came, on the other side of the river of rocks.
A: Three seeds, team. We are doing so well.
P: Nila? The shadow is behind us again. I can feel it. It feels cold.
A: Maybe it wants something. Maybe we should ask it.
M: Maybe we should go faster!
# The Cloud Whale | seed
@ jupiter | ship .3 ^200; pip .7 ^300
N: Jupiter is the biggest planet of all. You could fit a thousand Earths inside.
N: But you cannot stand on it. It is made of gas and clouds!
M: So where do we park?
W: You can park on me, if you like.
@ jupiter | boom .62 < *1.5; nila .16; moss .3 float
N: Out of the clouds came a whale, as soft as a pillow and as big as a ship.
W: I am Boom. I am sorry about my name. My tummy makes thunder.
A: Hello, Boom. We are looking for a star seed.
W: I know. I swallowed it. I thought it was a biscuit.
M: That is a mistake anybody could make.
W: Now I have hiccups! I need to eat something, but I must eat just the right groups.
> party 0 0
@ jupiter | boom .62 < *1.5; nila .16; moss .3; bolt .42
W: Hic! It did not work. Oh dear. Hic!
B: Bolt knows hiccups. You must say words that rhyme. It always works.
M: Is that true?
B: No. But it is fun.
> rhyme 0 0
@ jupiter | boom .62 < *1.5; nila .16; moss .3 | shake
N: Boom laughed. He laughed so much that all the clouds shook.
W: Ha! Ha! HIC!
N: Out flew the star seed, up, up, up, into the great red storm!
A: That storm is bigger than the whole Earth. We need to listen to the wind.
W: The wind sings a song before it opens. Listen, and sing it back.
> echo 0 1
@ jupiter | boom .4 *1.5; nila .3 ^215; moss .42 ^250; seed .85 ^260 | wind sparkle
N: The storm opened, like a big round door. Boom swam right into the middle.
N: It was quiet in there. In the middle of a storm, it can be very calm.
A: Got it! Star seed number four!
W: Can I come and see the stars, when you turn them on again?
A: You will have the best seat in the sky.
M: Now fly, Boom! Jump over those clouds! Faster!
> run 1 1
@ jupiter | boom .6 < cheer *1.5; nila .2 cheer; moss .36 cheer
N: They waved goodbye until Boom was just a tiny, happy cloud.
N: Four seeds found. Four seeds to go. They were half way there!
# Skating on Saturn | seed
@ saturn | nila .3; moss .5; pip .76 ^230
N: The rings of Saturn look smooth. But they are made of ice and rock.
M: Whoa! Slippy! Slippy! Nila, help! My legs are going different ways!
F: Ha ha! You skate like a potato!
@ saturn | fizz .9>.66 <; nila .22; moss .4 crouch
N: A small blue fox came whizzing by, on two silver skates.
F: I am Fizz, the fastest fox on the rings. Nobody can catch me!
A: We do not want to catch you, Fizz. Did you see a golden light?
F: Maybe I did. Maybe I hid it. If you win my race, I will tell you!
> dash 10 0
@ saturn | fizz .68 < sad; nila .24; moss .42 cheer
N: They raced around the ring. And Moss won! Nobody was more surprised than Moss.
F: You won. Nobody ever wins. That is because nobody ever plays with me.
A: Is that why you hid the seed? So that somebody would stay?
F: A little bit. Yes. I am sorry.
M: You do not need to hide things to make friends. You can just say, will you play?
F: Will you play?
M: Yes! What time is it? Is it play time?
> clock 0 0
@ saturn | fizz .66 < cheer; nila .24 cheer; moss .42 cheer; crystal .85 ^20
N: They played ice tag, and ice bowling, and who can be the best snowman.
F: The seed is inside the ice cave. But I hid it under so many things!
A: Read us your clues, Fizz, and we will find it.
> sentence 0 0
@ saturn | fizz .66 <; nila .24; moss .42; seed .55 ^150 | sparkle
N: Behind the last block of ice, the fifth seed was shining.
F: The ice is thin over here. Step on the right numbers, or it will crack!
> hop 5 1
@ saturn | fizz .72 < wave; nila .24 wave; moss .42 cheer; bolt .56 cheer
F: Will you come back, and play again?
A: We promise. And when the stars are on, you can skate in their light.
N: As the rocket flew away, Fizz drew a big heart on the ice with her skates.
B: Bolt has something in his eye. It is oil. It is only oil.
# The Sideways Planet | seed
@ uranus | nila .3; moss .52; pip .78 ^230
N: The next planet was pale blue and green, and it was lying on its side!
M: Is the planet tired?
A: Something very big bumped into it, long, long ago. Now it rolls around the Sun like a ball.
N: Here, everything felt upside down. Moss put his boots on his hands.
P: Even the words are the wrong way round. Listen carefully!
> pop 0 0
@ uranus | luma .74 < ^130; nila .24; moss .42
N: Then they saw a white wing, waving from behind the ice.
L: Nila! Moss! It is me, Luma! I followed your light, all the way from the Moon!
M: Luma! You flew all that way? In the dark?
L: I was brave. And I found something. The seed is frozen inside this ice.
B: Ice melts when it gets warm. But first, Bolt must know what floats.
> sink 0 0
@ uranus | luma .74 < ^130; nila .24; moss .42; crystal .58 *1.8
A: We need warm colours. Red and yellow, to make a little orange fire.
M: And blue and yellow makes green. That is my favourite. I wonder why!
> mix 0 0
@ uranus | luma .74 < ^130 cheer; nila .24; moss .42; seed .58 ^80 | sparkle
N: Drip, drip, drop. The ice melted, and the sixth seed rolled out.
N: But then the light went dim. A big, dark shape stood behind the ice.
X: Please. Please do not take the lights away.
M: It talked! The shadow talked!
@ uranus | luma .74 < ^130; nila .3; moss .16 crouch; murk .95>1.3
A: Wait! Do not go! Who are you?
N: But the shadow ran away. And it dropped something small on the ground.
A: It is a little drawing. A picture of a star, with a smile.
P: There are more bits of paper. Read them! Which letter is missing?
> vowel 0 1
@ uranus | luma .74 < ^130; nila .3; moss .5
N: The bits of paper said, my name is Murk, and I am all alone.
A: Oh, Moss. It is not a monster. It is somebody who is sad.
M: Then we have two jobs now. Find the seeds. And find Murk.
# The Windy Blue World | seed
@ neptune | ship .5 ^200 | wind
N: Neptune is the last planet, and the windiest place of all.
N: The Sun is so far away that it looks like just another star.
P: Hold on! The wind is too strong for me!
A: Pip! Pip! Take my hand!
N: But the wind took Pip, and blew the little comet away.
@ neptune | nila .3 gasp; moss .48 sad; bolt .66 | wind
M: Where is Pip? I cannot see the light anywhere.
A: We will find Pip. A friend is never lost while somebody is looking.
B: Bolt has a plan. Follow the ice dust. It makes a pattern.
> pattern 0 1
@ neptune | nila .24; moss .42; bolt .6 | wind dark
N: They called, and they called. The wind only howled back.
M: What if we never find Pip? What if I never said thank you?
A: Then let us look harder. Shine your light, Moss.
> seek 1 1
@ neptune | nila .22; moss .38; murk .76 < *1.4; pip .62 ^90 sleep | dark
N: Something was glowing behind a cloud. It was Pip, fast asleep!
N: And around Pip, like a big soft blanket, was the shadow.
X: The little one was cold. So I kept it out of the wind.
A: You saved Pip. Thank you. You are Murk, aren't you?
X: You know my name?
M: You dropped your drawing. It is very good. I like the smile.
X: I must go. If I stay near the light, it goes out. It always goes out.
@ neptune | nila .24; moss .4; murk .8>1.3 *1.4; pip .6 ^160; seed .7 ^40 | wind sparkle
N: And Murk was gone again. But he left a gift. It was the seventh star seed.
P: I had a lovely dream. It was so warm and quiet.
A: The wind is getting stronger. We have to go now!
> fly 1 1
@ space | ship .5 ^190; pip .76 ^280
A: Murk did not steal the seeds to be bad. He was cold, and he was lonely.
M: So where does somebody go, when they think that nobody wants them?
P: To the darkest place there is. I know the way.
N: And the little rocket turned, and flew into the dark.
# The Cave in the Dark | seed
@ murk | nila .24; moss .4; bolt .56; pip .76 ^210
N: Past the last planet, there was a cave. It was bigger than a mountain.
M: It is so dark that I cannot see my own nose. Do I have a nose?
A: Stay close. Hold hands. We will go in slowly.
B: There is a lock on the door. It opens with counting. By three, please.
> hop 3 1
@ murk | nila .24; moss .4; luma .62 ^150; pip .8 ^210
N: Inside, the walls were covered with pictures. Hundreds and hundreds of stars.
L: Murk drew all of these. Look! Each one has a name.
A: He has loved the stars for his whole life.
M: Some of the pictures have a twin. Shall we match them?
> memory 0 1
@ murk | murk .72 < *1.4 sad; nila .24; moss .4
X: Please go away. I break everything. I only wanted to hold one little light.
X: I touched the lighthouse, and it went dark, and the seeds flew away.
X: Now the whole sky is dark. And it is my fault.
A: Murk, you made a mistake. A mistake is not the same as being bad.
M: I make mistakes every day. I put soup in my boots this morning.
X: Why did you put soup in your boots?
M: That is a very good question.
N: And then there was a tiny, rusty sound. Murk was laughing.
A: Tell us your story, Murk. We will read it with you.
> read 0 1
@ murk | murk .7 < *1.4; nila .24; moss .4; seed .56 ^60
X: This is the last seed. It fell into my cave. I tried to keep it safe.
P: It is not going dark! Murk, look! You are holding it, and it still shines!
X: It is warm. It is not afraid of me.
A: You know, we can only see the stars because of the dark. They need you.
X: The stars need me?
M: Of course! Who can see a star in the daytime?
A: Come with us. Help us to light the sky. Can you share the lights with everybody?
> share 0 1
@ murk | murk .6 cheer *1.4; nila .2 cheer; moss .36 cheer; pip .82 ^230 cheer | sparkle
N: Murk took Nila's hand. His hand was as soft as the night.
N: Eight star seeds. Six good friends. And one very important job.
# The Star Lighthouse | medal
@ lighthouse | nila .2; moss .34; murk .52 *1.3; pip .7 ^240 | dark
N: At the very edge of the sky stood the Star Lighthouse, tall and dark.
K: Who is there? Oh! It is the shadow! Please, do not hurt us!
A: This is Murk. He is our friend. And he came to say something.
X: I am sorry. I did not know that I would hurt the light. I want to help.
K: That was a brave thing to say. Then come in, all of you, and hurry!
K: The lamp has a lock, with a clock on it. We must set the right time.
> clock 0 1
@ lighthouse | keeper .3; nila .5; moss .64; bolt .8 | dark
K: Now, the eight seeds must go in the right order. Listen for their names.
> pop 0 1
@ lighthouse | keeper .3; nila .5; moss .64; bolt .8 | dark
K: And the stairs are broken! We need new steps, right up to the top.
B: Bee boo! Bridges, stairs, it is all the same. Bolt is ready!
> bridge 0 1
@ lighthouse | keeper .22; nila .38; murk .56 *1.3; seed .74 ^210 | sparkle
N: One, two, three, four, five, six, seven. Seven seeds were in the lamp.
K: The last seed must be put in by the one who needs it most.
N: Everybody looked at Murk.
X: Me? What if it goes dark again?
A: Then we will light it again. Together.
K: The lamp will sing its song. Sing it back, Murk. Do not be afraid.
> echo 0 2
@ lighthouse | murk .5 cheer *1.4; nila .2 cheer; moss .34 cheer; keeper .72 cheer; pip .86 ^240 cheer | stars sparkle
N: For one moment, there was nothing. And then, light!
N: Pop! Pop! Pop! One by one, every star in the sky came back.
M: Ninety-eight! Ninety-nine! One hundred! And I only counted them once!
K: Murk, will you stay here with me? A lighthouse needs the light, and it needs the dark.
X: I have never had a home before. Yes. Yes, please!
@ space | ship .2>.7 ^170; pip .84 ^300 cheer | stars
N: On the way home they saw Boom, and Fizz, and Luma, all dancing in the starlight.
A: Fly one more time around the stars, Moss?
M: One more time!
> fly 0 2
@ night | nila .3; moss .5; bolt .68; pip .84 ^230 | stars sparkle
N: That night, Nila and Moss sat on their hill again. And this time, Bolt sat with them.
M: Look! That new star is blinking at us. It is a bit wonky.
A: That is Murk. He is waving good night.
B: Bolt has oil in his eye again.
M: No, Bolt. That is called being happy.
N: And if you look up tonight, you may see it too. Good night, little star.
`], wood: ['Forest Quest', `
# The Quiet Forest | ball
@ village | rafi .3; ball .42
N: It was morning in the village. Rafi took his red ball to the river.
@ mud | rafi .3; ball .42
R: Good morning, river! Oh! Where did you go?
N: The river was gone. There was only mud, and one very cross duck.
R: And listen. No birds are singing. The forest is too quiet.
N: Then the bushes shook. Two bright eyes looked out.
@ mud | rafi .3; tamu .74 <
R: Tamu! You came back!
T: Hello, my friend. I came because I need your help.
T: The river has stopped. The trees are thirsty, and the birds have lost their song.
R: Rivers cannot just stop. Something must be wrong at the very top.
T: The river begins at the Singing Spring, high up on the mountain.
T: It is a long, long way. No boy has ever walked there.
R: Then I will be the first! First, let me pack my bag.
> memory 0 0
@ mud | rafi .34 wave; tamu .7 <
N: Rafi packed a hat, a rope, a bell, and six mangoes. And his red ball, of course.
R: Mama says I can go, if I am home before the full moon. Look, I must count the days.
> nest 0 0
@ forest | rafi .3>.44; tamu .72 | leaves
N: So the boy and the tiger walked into the forest, side by side.
T: Walk softly, and look down. The ground can tell you a story.
R: Footprints! Somebody was here before us. Who was it?
> tracks 0 0
@ forest | dolly .72 <; rafi .3; tamu .1
N: Behind a tree stood a little deer. She was too tired to run.
D: Have you got any water? My mother is so thirsty.
R: Take my bottle, please. We are going to bring back the river!
D: To the Singing Spring? Then you will need friends. Nobody gets there alone.
T: She is right. Climb on my back, Rafi. Hold on tight!
> run 2 0
@ forest | tamu .3>.76; rafi .14>.5
N: They ran until the sun was high, and the village was far behind.
R: Tamu? What if we cannot fix it?
T: Then we will know that we tried. That is how every brave thing begins.
# The Monkey Bridge | rope
@ canyon | rafi .24; tamu .46
N: The path stopped. In front of them was a deep, deep valley.
R: There was a bridge here. Look, only two ropes are left.
Y: Oo oo! Toll, please! Two mangoes to cross! Three mangoes to look!
@ canyon | rafi .22; tamu .42; momo .74 <
N: A small monkey dropped down from a tree. He wore a leaf for a hat.
Y: I am Momo, King of the Bridge!
T: Momo, there is no bridge.
Y: That is why it is so cheap.
R: We can build a new one. But the planks must be just the right length.
> bridge 1 0
@ canyon | rafi .24; tamu .44; momo .72 <
Y: Not bad, not bad. But my family is hungry. The fruit trees are dry.
R: I have six mangoes. If we share them, there will be enough for everybody.
> share 0 0
@ canyon | rafi .24; tamu .44; momo .72 < cheer; mango .86
N: The little monkeys ate and ate. They had juice in their ears.
Y: Nobody ever shared with Momo before. I always had to grab.
R: If you share, you get something better than a mango.
Y: Two mangoes?
R: No, Momo. A friend!
Y: Oh. That is good too. Momo likes to play with words. Do you?
> rhyme 0 0
@ canyon | rafi .24 cheer; tamu .44; momo .72 < cheer
Y: Cat, hat! Bee, tree! You are clever, for somebody with no tail.
N: Then Momo gave Rafi his treasure. It was a long, strong vine.
Y: This is my best swinging rope. You may need it, up there.
Y: Hop along the tree tops with me! Count by two, and do not look down!
> hop 2 1
@ canyon | rafi .56; tamu .76; momo .24 wave
N: On the other side, they turned around and waved.
Y: Bring back the river, tiger boy! I want a bath!
T: That monkey has never had a bath in his life.
# The Honey Queen | honey
@ honey | rafi .3; tamu .56
N: The next day, they came to a field full of flowers. It should have been buzzing.
R: I can see bees, but they are all sitting down. They look so sad.
@ honey | bina .7 < ^140; rafi .24; tamu .44
Q: Who comes to the garden of Queen Bina?
R: I am Rafi, Your Majesty. And this is Tamu. He only looks scary.
Q: My bees are lost. Without the river, the flowers are closing. We cannot find the open ones.
T: Bees do a little dance, to tell their friends where the flowers are.
Q: Yes! But the dancers forgot the steps. Can you find the pattern?
> pattern 0 0
@ honey | bina .7 < ^140 cheer; rafi .24; tamu .44
N: Wiggle, wiggle, turn. Wiggle, wiggle, turn. The bees began to dance!
Q: Now they must learn the names of the flowers. What letter do they start with?
> first 0 0
@ honey | bina .7 < ^140; rafi .24; tamu .44
Q: And now, fly with me, little boy. I will show you the world from above.
R: But I cannot fly!
Q: Close your eyes, and think like a bee.
> fly 2 0
@ honey | bina .7 < ^140 cheer; rafi .24 cheer; tamu .44
N: Did Rafi really fly? He was never quite sure. But his hair was full of petals.
N: The bees filled up their jars, in neat little rows.
Q: Count them for me, please. The same number in every row.
> party 0 0
@ honey | bina .66 < ^140; rafi .24; tamu .44; hive .86 ^120
Q: You are kind, and you are good at counting. Those are the two best things.
Q: Take this beeswax. It is smooth and slippery. It can make heavy things slide.
R: Thank you, Queen Bina. What should I do with it?
Q: You will know, when it is time.
N: That night they slept under the hive. And the whole tree hummed them to sleep.
# The Crocodile Who Was Stuck | log
@ mud | rafi .26; tamu .48
N: The forest went down, down, down, to a wide and muddy bend.
T: This was the deepest part of the river. Now look at it.
C: Mmmf. Hello? Is somebody there? I seem to be stuck.
@ mud | kumi .68 < *1.2; rafi .2; tamu .38 | bubbles
R: Tamu! It is a crocodile! A very big crocodile!
C: Yes, yes. Big teeth, big mouth. But I am only yawning. It keeps me cool.
C: I am Kumi. I have been stuck in this mud since Tuesday.
R: He does not look dangerous. He looks embarrassed.
T: Real crocodiles are dangerous, Rafi. But Kumi is a very old friend.
R: We need something that floats, to put under him. Will it float, or will it sink?
> sink 0 0
@ mud | kumi .68 < *1.2; rafi .2; tamu .38; log .86
R: Wood floats! We can use this big log.
C: Clever boy. Now, let us all pull on the vine. Ready? Spell the magic word!
> spell 0 0
@ mud | kumi .68 < cheer *1.2; rafi .2 cheer; tamu .38 | bubbles
N: Pull! Pull! Pull! And then, plop! Out came Kumi, like a cork from a bottle.
C: Oh, that is much better. I can feel all my toes. One, two, three, lots.
N: Kumi's eggs were in the mud too. They had to keep them warm.
> nest 0 1
@ mud | kumi .68 < *1.2; rafi .2; tamu .38
C: You saved my babies. How can I thank you?
R: Do you know why the river stopped?
C: There was a great storm, seven nights ago. I heard a boom, from the top of the mountain.
C: After that, the water went away. Take this long, strong log. A long stick can move the world.
T: Can we ride across on your back, Kumi?
C: Hop on! But only step on the right stones. Count by five.
> hop 5 1
@ mud | kumi .3 cheer *1.2; rafi .56 wave; tamu .78
C: Good luck, little friends! And if you see my hat, please send it down!
R: Kumi! You are wearing it!
C: Oh. So I am.
# The Night of the Fireflies | lantern
@ nightwood | rafi .3; tamu .52 | fireflies
N: Night came. The moon was thin, and the forest was full of small noises.
R: Tamu, did you hear that? Something said, whoo.
O: Whoo. Whoo is there?
@ nightwood | olo .76 < ^170; rafi .24; tamu .46 | fireflies
N: An old owl turned his head, right round to the back.
R: How did you do that?
O: My eyes cannot move, young man. So I move my head instead. It is very handy.
O: I am Olo. I am the teacher of this forest. School is at midnight.
T: He will ask you questions. He always asks questions.
O: Question one! Look at the clock in the moonlight. What time is it?
> clock 0 0
@ nightwood | olo .72 < ^170; rafi .24; tamu .46 | fireflies
O: Good. Question two. Can you read in the dark?
R: Not very well. It is too dark to see the words.
O: Then ask the fireflies. They make their own light, inside their tummies.
O: They blink to say hello. Watch how they blink, and blink it back.
> echo 1 0
@ nightwood | olo .72 < ^170 cheer; rafi .24 cheer; tamu .46 | fireflies sparkle
N: Hundreds of tiny lights came down, and sat in Rafi's hair.
R: It tickles! Now I can see. Now I can read!
> sentence 0 0
@ nightwood | olo .72 < ^170; rafi .24; tamu .46 | fireflies
O: Very good. Now listen to me. There is somebody crying, near the old cave.
O: My eyes are good, but my wings are old. Will you find her?
T: Of course we will.
O: Then take this lantern. The fireflies would like to go with you.
> seek 2 1
@ nightwood | rafi .3; tamu .52; lantern .4 ^40; olo .8 < ^190 | fireflies
N: They walked through the night, with a lantern full of stars.
R: Tamu? I am not scared when you are here.
T: I will tell you a secret. I am not scared when you are here, too.
# The Little Lost Elephant | drum
@ nightwood | hati .74 < sad; rafi .24; tamu .46 | fireflies
N: Behind the old cave sat a baby elephant. She was crying big, round tears.
H: I lost my mummy. There was a storm, and a big noise, and I ran and ran.
R: I got lost in this forest once. Tamu helped me to get home.
T: And now we will help you. What is your name, little one?
H: Hati. I am three. I can count to three, too. One, two, three!
R: That is very good counting! Shall we play a game, to feel better?
> shoals 0 0
@ nightwood | hati .7 <; rafi .24; tamu .46 | fireflies
H: Look, big footprints! Those are my mummy's feet!
T: We will follow them. But some are old, and some are new.
> tracks 0 1
@ forest | hati .56; rafi .3; tamu .82 | leaves
N: In the morning, they followed the footprints up the hill.
H: I can hear Mummy with my feet.
R: With your feet?
T: Elephants can feel a rumble in the ground, from very far away.
H: It goes boom, boom, ba boom. Mummy is drumming! Drum it back!
> echo 2 1
@ forest | hati .5; rafi .26; tamu .78 | leaves shake
N: Boom, boom, ba boom! The ground shook. The leaves danced.
H: She heard us! She says, come to the high path. But she sounds stuck.
R: Then we have to hurry. Read the signs on the trees, quick!
> read 0 1
@ forest | hati .5 cheer; rafi .26; tamu .76 | leaves
H: I can carry the log, Rafi. I am little, but I am very strong.
N: And Hati picked up the long, long log, as if it was a feather.
R: You are the strongest three year old I have ever met.
N: But over their heads, the sky was turning dark.
# The Big Storm | brave
@ cave | rafi .3; tamu .54; hati .78 < | rain
N: Crash! The storm came back. They ran into a cave, dripping wet.
H: I do not like the big noise!
T: That is thunder. It is only the sound that lightning makes.
R: First we see the flash, and then we hear the boom. Light is much faster than sound.
T: So we can count, after the flash. If the numbers get bigger, the storm is going away.
> dash 1 1
@ cave | rafi .3; tamu .54; hati .78 < | rain
N: They counted to ten. Then to twenty. The boom was getting smaller.
H: Can we make a fire? A pretend one? With colours?
> mix 0 0
@ cave | rafi .3; tamu .54 sit; hati .78 < | rain
R: Tamu, tell us a story, please. One about when you were small.
T: When I was a cub, I was afraid of the river. All that water, so loud and so fast.
T: My mother said, being brave does not mean that you are not afraid.
T: It means you are afraid, and you put one paw in anyway.
H: I am going to put one paw in.
R: You have feet, Hati.
H: Then I will put one foot in!
> memory 0 1
@ cave | rafi .3; tamu .54; hati .78 <
N: They told stories until the rain stopped. Drip. Drop. Drip.
R: Look, the rain made a tiny river. It is going down the hill!
T: Water always finds the way down. That is why rivers start high up.
R: So if we go up, up, up, we will find the start!
> run 2 1
@ cliffs | rafi .3; tamu .54; hati .78
N: They came out of the trees. And there was the mountain, touching the clouds.
H: It is very, very tall.
T: Yes. But we do not have to climb a mountain. We only have to climb one step.
R: And then one more!
# The Talking Mountain | whistle
@ cliffs | rafi .3; tamu .56; hati .8
N: Up they went. The path was as thin as a ribbon.
R: Hello!
N: Hello! Hello! Hello, said the mountain.
H: The mountain can talk!
T: That is an echo. Your voice hits the rock, and it bounces back, like your ball.
R: Hello, mountain! Do you want to sing with us?
> echo 1 1
@ cliffs | rafi .28; tamu .5; hati .72; momo .9 < ^150
Y: Oo oo! Did somebody say party?
R: Momo! What are you doing here?
Y: The bridge was boring without you. And I came to help. Mostly for the mangoes.
T: The steps are broken here. We need the right numbers to go up.
> hop 10 1
@ cliffs | rafi .28; tamu .5; hati .72; momo .88 <
N: Half way up, there was an old stone door, with shapes on it.
R: Long ago, somebody made this. Maybe they looked after the spring.
> shapes 0 1
@ cliffs | rafi .28; tamu .5; hati .72; flute .4 ^90 | sparkle
N: The door opened with a long, slow groan. Inside, there was a wooden flute.
T: This is the old song of the forest. Everybody who hears it will come to help.
R: But there are words missing from the song. Can we fix them?
> vowel 0 1
@ cliffs | rafi .3 wave; tamu .52; hati .74 cheer; momo .9 < cheer
N: Rafi blew into the flute. The song flew over the cliffs, over the trees, over the mud.
N: Far away, a queen bee lifted her head. A crocodile put on his hat.
N: And an old owl said, whoo. It is time.
H: Mummy! I can hear Mummy! She is just around the corner!
# The Great Stone | paw
@ spring | rafi .24; tamu .44; hati .62; boulder .84 *1.3
N: And there it was, the Singing Spring. But it was not singing.
N: A stone as big as a house was sitting right on top of it.
R: The storm rolled it down the mountain! That is why the river stopped.
H: Mummy is behind it! Mummy!
N: From behind the stone came a soft, low sound. Boom, boom, ba boom.
T: Together, everybody. One, two, three, push!
N: They pushed, and they pushed. The stone did not move at all.
R: It is too heavy. We are too small.
T: We are small. So we have to be clever. Think, Rafi. What do we have?
R: Momo's vine. The beeswax. Kumi's long log. Let me make a plan!
> sentence 0 1
@ spring | rafi .24; tamu .44; hati .62; boulder .84 *1.3; log .7 ^20
R: If I put the log under the stone, and push down here, the stone will go up!
T: That is called a lever. A small push, on a long stick, can lift a big thing.
Y: And I will make a ramp! How high should it be?
> ramp 0 1
@ spring | rafi .2; tamu .36; momo .5; hati .64; boulder .86 *1.3
N: They put the beeswax on the ramp. They tied the vine around the stone.
R: We still need more help. We need everybody.
O: Whoo. Did somebody call for everybody?
@ spring | olo .5 ^240; bina .34 ^200; kumi .13 *.9; dolly .27 *.85; rafi .42; tamu .62; boulder .88 *1.3
N: They all came. The owl, and the bees, and the deer. And Kumi, very slowly.
C: I walked up a mountain. On these legs! I hope that you are proud of me.
Q: My bees are ready. A hundred little wings can push, too.
R: Then let us make teams. The same number in every team!
> share 0 1
@ spring | kumi .16 *.9; rafi .36; tamu .54; hati .7; boulder .88 *1.3 | shake
R: Ready? Pull when I count! By three!
> dash 3 1
@ spring | rafi .3 worry; tamu .5; hati .68; boulder .86 *1.3 | shake
N: Creak. The stone moved, just a little bit.
H: I am putting one foot in!
N: Little Hati pushed, with all of her might. And from the other side, her mummy pushed too.
N: Creak. Crack. And then!
# The River Sings Again | medal
@ waterfall | rafi .26 cheer; tamu .46; hati .66 cheer; momo .84 < cheer | sparkle bubbles
N: Whoosh! The stone rolled away, and the water jumped up into the sky!
R: We did it! We did it! The river is back!
H: Mummy! Mummy! Mummy!
N: The mother elephant put her long trunk around Hati, and did not let go for a long time.
T: She says thank you. She says that you have the heart of an elephant, Rafi.
R: Is that good?
T: It is the biggest heart there is.
C: Well, what are we waiting for? Last one down the river is a rotten egg!
> run 3 2
@ waterfall | kumi .26 cheer *1.2; rafi .5 cheer; tamu .74 | bubbles sparkle
N: Down the mountain they went, sliding, and splashing, and laughing.
N: The water ran past the cliffs, and past the cave, and into the thirsty trees.
Q: Look! The flowers are opening. Let us count them from above!
> fly 2 1
@ forest | dolly .7 <; rafi .26; tamu .46 | leaves fireflies
N: One bird began to sing. Then ten. Then a hundred.
D: My mother is drinking! Thank you, Rafi. Thank you, Tamu.
R: Everybody helped. Nobody gets there alone. You told us that.
O: One last question, young man. The hardest one of all. Are you ready?
> spell 0 2
@ evening | rafi .3; tamu .6 <; ball .42 | fireflies
N: They came to the edge of the forest. The moon was round and full.
R: I am home, just in time. Will you come and live with us, Tamu?
T: A tiger needs the forest, Rafi. And the forest needs its tigers.
T: But when you hear the river sing, that is me, saying hello.
R: Then keep my red ball. So that you do not forget me.
T: I could never forget you. But I do like the ball.
> memory 0 2
@ village | rafi .3 wave; dolly .62 <; momo .8 < cheer | fireflies sparkle
N: The next day, Rafi and all the children planted one hundred little trees.
N: And every morning, he goes down to the water, and he says, good morning, river!
N: And if you listen, very quietly, the river answers.
R: Did you hear that? It said good morning to you, too!
`] };
/** A short name for a spoken line, the same here and in tools/voice_el.py. */
const lineId = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return 'S' + h.toString(36); };
/** The quests as lists: chapters of { title, prize, beats }, each beat a line, a scene or a game. */
const readQuest = src => src.split('\n').reduce((all, row) => { row = row.trim(); if (!row) return all; const cut = row.slice(1).split('|').map(q => q.trim()), beats = all.length && all[all.length - 1].beats; if (row[0] === '#') all.push({ title: cut[0], prize: cut[1], id: lineId('N: ' + cut[0]), beats: [] }); else if (row[0] === '@') beats.push({ bg: cut[0], cast: (cut[1] || '').split(';').map(q => q.trim().split(/\s+/)), fx: (cut[2] || '').split(' ') }); else if (row[0] === '>') { const g = cut[0].split(/\s+/); beats.push({ game: g[0], n: +g[1], lv: +g[2] }); } else if (row[0] === '?' || row[0] === '=') { const line = row.slice(2).split('|')[0].trim(); beats.push({ ask: row[0], who: line[0], text: line.slice(3), id: lineId(line), opts: cut.slice(1).map((q, i) => { const z = q.split(':'), label = z.slice(1).join(':'); return { p: z[0], label, id: lineId('N: ' + label), right: !i }; }) }); } else { const only = /^[12] /.test(row) ? +row[0] : 0, line = only ? row.slice(2) : row; beats.push({ who: line[0], text: line.slice(3), id: lineId(line), only }); } return all; }, []);
