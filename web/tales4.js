'use strict';
/* The Great Festival Parade: a quest around the world, one real year long. Rows as in tales2.js.
   Checked customs: Bangla New Year is 14 April, with paper masks and red and white clothes; Egypt's spring picnic has painted eggs; Japan's star festival is 7 July, with wishes on bamboo
   and paper cranes for a long life; Andean weavers make red from a tiny insect on a cactus; Lamu in Kenya has a November festival with donkeys, boats and drums; in a carnival band the biggest drum keeps the beat.
   Old Egyptian signs: owl = m, water = n, mouth = r. The drum code in the Kenya chapter is the children's own game, not a custom. */
Object.assign(WHO, { x: ['Tara', 'tara'], b: ['Pom', 'pom'], d: ['Flick', 'flick'], v: ['Arif', 'arif'], k: ['Hana', 'hana'], m: ['Omar', 'omar'], q: ['Amani', 'amani'], y: ['Killa', 'killa'], s: ['Davi', 'davi'] });
QUEST.fest = ['Festival Quest', `
# The Windy Invitations | invite
@ festtown | tara .3; pom .66 <
n: In the town of Wobbleton, everybody was busy. In one year, there would be a great festival parade.
x: Six golden invitations, for six friends, in six countries! Are they all in your bag, Pom?
b: All six! I am a post bird. I have never lost a letter. Well. Only that one time. And the other time.
n: And just then, the wind came round the corner.
@ festtown | tara .3 worry; pom .66 < sad | wind
n: Whoosh! It pulled the bag open. And up went the invitations, over the roofs, and far away.
b: Oh no! My letters! Come back! You have not got a stamp!
x: They are flying all over the world! We have to find them, Pom.
> gone 0 0
@ festtown | tara .3; pom .66 <
b: But the world is so big. And I am so round.
x: Then we go one country at a time. We have a whole year.
= x: What shall we take with us? | sandwich:something to eat | bell:something to ring
1 x: Sandwiches! Nobody can look for letters with an empty tummy.
1 b: I have already eaten mine. And yours. Sorry.
2 x: A bell! Then everybody can hear that the post is coming.
2 b: Ding, ding! Oh, I like that. Ding, ding, ding, ding, ding!
b: Festival ears on! Listen well. The first letter flew to Bangladesh.
> flags 0 0
@ festtown | tara .3; pom .5 <; flick .84 ^330 *.8 < | wind
n: High up on a roof sat a small magpie. She had seen everything.
d: Six invitations. Hmm! And who is on the list, I wonder?
n: And before anybody could say hello, she was gone.
? b: What do you remember? How many letters flew away? | 6:six | 2:two | 9:nine
x: Hold on tight, Pom. Here we go!
# New Year in April | tigermask
@ dhaka | tara .26; pom .46
? b: What do you remember? What are we looking for? | invite:golden letters | fish:a fish | shoe:a shoe
n: They landed in Bangladesh, early in the morning. The whole street was painted with flowers.
x: Pom, lift your feet! You are standing on a flower as big as a bus!
@ dhaka | tara .26; pom .46; arif .76 < cheer
v: Shubho Noboborsho! That means, happy new year! I am Arif.
x: Happy new year? But it is April!
v: Our new year starts in April. So today, everything is new!
b: Can I have a new year in April, too? I did not finish the last one.
n: Everybody was wearing red and white. And down the street came giant paper animals.
v: Festival ears on! We carry big masks in the parade. A tiger, and an owl.
> pattern 0 0
@ dhaka | tara .26; pom .46; arif .7 <; tigermask .87 *1.3
v: This is my tiger. But I have painted only one half. The other half must look the same.
x: Like a butterfly! What is on the left is on the right, too.
> masks 0 0
@ dhaka | tara .26 cheer; pom .46; arif .7 < cheer; tigermask .87 *1.3 | sparkle
n: Now the tiger had two happy eyes, and two sets of stripes.
= v: Which mask do you want to carry? | tigermask:the tiger | owlmask:the owl
1 x: The tiger! Roar! I am the loudest tiger in the street!
1 b: Please do not eat the post bird.
2 x: The owl! Hoo, hoo! I can see you, even in the dark!
2 b: An owl! At last, a mask with a proper beak.
? v: What did we learn? What does Shubho Noboborsho mean? | bunting:happy new year | bed:good night | cake:more cake
x: Arif, did you see a golden letter?
v: Yes! It fell into the big drum. But somebody was there before you.
n: The letter was open. And next to it lay a small black and white feather.
# The Parade of Paper Animals | owlmask
@ dhaka | tara .26; pom .46; arif .76 <
? b: What do you remember? What did we find next to the letter? | feather:a feather | key:a key | sock:a sock
x: Dear Arif. Please come to our festival. There will be a parade, and music, and you.
v: Me? In a parade on the other side of the world? Yes! Yes! Can my tiger come, too?
b: Of course. I will need a bigger bag.
n: But then a girl came running. The little paper animals had all got mixed up!
> odd 0 0
@ dhaka | tara .26; pom .46; arif .76 <
v: Thank you! Now the parade can begin. Birds first, then the fish, then the big ones.
b: Festival ears on! Listen for the thing that everybody does together.
n: The drums began to play. And everybody sang the new year song, all together.
> echo 1 0
@ dhaka | tara .26 cheer; pom .46 cheer; arif .76 < cheer | sparkle
x: I do not know the words! I am just singing, la, la, la!
v: That is fine. La la la is the same in every country.
= v: Are you hungry? | ricefish:rice and fish | p-mango:a mango
1 n: Arif's mother gave them rice and fish. It is what many families eat on this day.
1 b: Fish! This is the best new year that I have ever had.
2 n: Arif gave them a sweet yellow mango. The juice ran down to their elbows.
2 b: I have a beak full of sunshine.
@ dhaka | tara .26; pom .46; arif .7 <; flick .87 ^340 *.8 <
n: On the wire above the street sat the magpie. She was holding a tiny paper mask.
d: Arif, Arif, Arif. That letter only says Arif. Hmpf!
x: Wait! Who are you?
n: But she was already flying away, over the river, and into the blue.
? v: What did we learn? What does everybody do together? | drum:they sing | bed:they sleep | ui-lock:they hide
b: She is flying to Egypt! That is where the next letter is!
# The Picture Wall | paintegg
@ nile | tara .26; pom .46
? b: What do you remember? Who gave us a mask to carry? | arif:Arif | cat:a cat | robot:a robot
n: They landed in Egypt, by a river so long that it takes weeks to sail all the way down.
b: The Nile! Look at all those boats. And look at all that lunch!
@ nile | tara .26; pom .46; omar .76 < cheer
m: Ahlan! That means hello. I am Omar. Today is our spring day. Everybody has a picnic!
x: Why are the eggs so colourful?
m: We paint them. People here have had a spring party for a very, very long time.
= m: How do you want to paint your egg? | sun:with a sun | fish:with a fish
1 n: Tara painted a big yellow sun. Now the egg looked warm, even when it was cold.
1 b: May I sit on it? Just for a minute? It is a bird thing.
2 n: Tara painted a blue fish with a big smile.
2 b: A fish on an egg! That is two breakfasts in one.
> memory 0 0
@ nile | tara .26; pom .46; omar .76 <
m: Your letter flew behind the old wall. But the wall is full of pictures.
x: Are they stories?
m: They are writing! Long, long ago, people here wrote with pictures. Today we write with Arabic letters.
m: Festival ears on! Each picture has a sound. The owl says mmm. The water says nnn. The mouth says rrr.
> glyphs 0 0
@ nile | tara .26 cheer; pom .46; omar .76 < cheer; invite .6 ^150 | sparkle
n: They read the pictures, one by one. And there was the letter, behind the last stone!
m: Dear Omar! That is me! I will bring my paints. A parade needs colours.
x: It is open again. And there is another feather.
? m: What did we learn? Which picture says mmm? | owl:the owl | fish:the fish | sun:the sun
b: Somebody is reading my post! That is very rude. Or very sad. I am not sure which.
n: On top of the wall, in the dust, stood one small word. Somebody had tried to write it with a claw.
x: It says, me. Just, me.
# The Paper Bird | crane
@ bamboo | tara .26; pom .46 | stars
? b: What do you remember? What did Omar teach us to read? | owl:picture writing | bell:the bell | hat:a hat
n: Summer came. On a warm evening in July, they landed in Japan.
x: It is so quiet here. I can hear the bamboo talking.
@ bamboo | tara .26; pom .46; hana .76 < | stars
k: Konnichiwa! That means hello. Oh! What a beautiful big bird you are.
b: Me? Beautiful? Tara, did you hear that? Write it down!
k: I am Hana. I am folding a bird, too. A paper crane. You only need one piece of paper.
k: Festival ears on! A paper crane is a wish for a long and healthy life.
> shapes 0 0
@ bamboo | tara .26; pom .46; hana .7 <; crane .87 ^120
x: Fold, and turn, and fold. Mine looks like a potato.
k: My first one did, too. And my second one. Try again, slowly.
n: Tara tried again, slowly. And look! It had two wings, a neck, and a tail.
> steps 4 0
@ bamboo | tara .26 cheer; pom .46; hana .7 < cheer; crane .87 ^150 | sparkle
x: I did it! I made a bird out of nothing but paper!
= k: Who should have your crane? | pom:Pom | flick:the magpie
1 x: It is for you, Pom. So that you live for a hundred years.
1 b: A hundred! Then I will need more sandwiches.
2 x: It is for the magpie. I think that she is lonely.
2 n: Tara put the crane on a branch. And a small black wing pulled it into the leaves.
? k: What did we learn? What is a paper crane for? | ui-heart:a long life | sandwich:for lunch | hat:for your head
x: Hana, have you seen a golden letter?
k: Something golden is hanging high up, in the wish tree. But we can only go there when the stars come out.
# The Wish Tree | wishbamboo
@ bamboo | tara .26; pom .46; hana .76 < | stars
? b: What do you remember? What did we fold? | crane:a crane | boat:a boat | shoe:a shoe
k: Tonight is the star festival. Two stars in the sky are best friends. But a river of stars lies between them.
x: Do they never meet?
k: One night in every year, they do. Tonight!
k: Festival ears on! We write a wish on paper, and hang it on the bamboo.
> dots 0 0
@ bamboo | tara .26; pom .46; hana .7 <; wishbamboo .87 *1.5 | stars
b: I wish for a fish. Is that a good wish?
k: It is a very short one. So there is room for another.
= x: What shall I wish for? | ui-heart:for my friends | star:to see far away
1 x: I wish that all my friends will be happy. Even the ones that I have not met.
1 k: That is a big wish, for such a small paper.
2 x: I wish that I can see the whole world.
2 b: You are doing it already!
> series 0 0
@ bamboo | tara .26; pom .46; hana .7 <; wishbamboo .87 *1.5; invite .62 ^230; wishstrip .73 ^260 | stars sparkle
n: At the top of the tree hung the golden letter. And next to it hung a very small wish.
x: The writing is all scratchy. It says, I wish that somebody would ask me, too.
k: Who wrote that?
n: Something moved in the bamboo. A tail. A long, black, shiny tail.
b: The magpie! It was the magpie, all the time!
? k: What did we learn? When do the two stars meet? | 1:one night a year | 10:every ten minutes | bed:never
k: Dear Hana! They want me to come! I will bring a thousand cranes. Well. Maybe ten.
x: Magpie! Wait! We are not angry!
n: But she was gone. And only the bamboo was talking.
# The Llama Thief | woolball
@ andes | tara .26; pom .46
? b: What do you remember? Who wrote the small wish? | flick:the magpie | cat:a cat | crown:a king
n: In Peru, the mountains are so high that they landed above the clouds.
b: Huff! Puff! Who took all the air?
x: There is less air up here. Go slowly, Pom.
@ andes | tara .26; pom .46; killa .76 < worry
y: Allillanchu! That means, how are you? I am not so well. My llama has run off with my wool!
x: A llama stole your wool?
y: His name is Fluff. He thinks that it is still his.
y: Festival ears on! The red thread goes over the bridge, past the stones, and up the hill.
> maze 0 0
@ andes | tara .26; pom .46; killa .7 <
n: They followed the red thread. Over the bridge. Past the stones. And up the hill.
= y: How do we find him now? | llamasteps:look at the ground | ui-ear:listen
1 y: Look! Two toes. Those are llama feet, for sure.
1 b: I only see one foot. Oh. I am standing on the other one.
2 n: They stood very still. And from behind a rock came a sound. Hmmmm.
2 y: Llamas hum! He always hums when he has done something silly.
> tracks 0 0
@ andes | tara .26; pom .46; killa .66 < cheer; fluff .86 < *1.6; woolball .84 ^235 *.6
n: And there he was. He had red wool on his ears, and red wool on his nose. He looked very pleased.
y: Fluff! You are not a scarf!
x: He has something in his mouth. It is golden!
b: My letter! Spit it out! Good boy. Oh. It is a bit wet.
? y: What did we learn? What does a llama do when he is silly? | bell:he hums | cake:he bakes | book:he reads
y: Dear Killa! Come to our festival! But first, I have to finish the big cloth. Will you help me?
# The Red Secret | cloth
@ andes | tara .26; pom .46; killa .7 <; fluff .88 < *1.6
? b: What do you remember? Who ran off with the wool? | fluff:Fluff | dog:a dog | duck:a duck
y: This is how we make cloth. Threads go up and down. And one thread goes over, and under, and over.
x: Over, under, over, under. It is like a very small road.
y: Festival ears on! Do you know where our red colour comes from? From a tiny insect, that lives on a cactus!
b: An insect? I nearly ate one of those this morning!
> weave 0 0
@ andes | tara .26 cheer; pom .46; killa .7 <; cloth .88 *1.5 | sparkle
y: My grandmother taught me this pattern. And her grandmother taught her.
x: So the cloth remembers all the grandmothers.
= y: What shall we put in the last row? | ^:mountains | fluff:Fluff
1 n: They made a row of little mountains. Up, and down, and up, and down.
1 b: I am out of breath, just looking at it.
2 n: They made a row of tiny llamas. One of them had red wool on its nose.
2 y: He is so proud. Look at his ears!
> weave 1 1
@ andes | tara .26; pom .46; killa .7 < cheer; fluff .88 < *1.6 | sparkle
y: It is finished! This cloth will go to the parade. And so will I! And so will he!
n: But one ball of wool was missing. In its place lay a black and white feather.
x: She took only one. A blue one. What does she need it for?
? y: What did we learn? Where does the red come from? | cactus:a tiny insect | apple:an apple | hat:a hat
b: She is building something. Birds always build something.
# The Drums by the Sea | ngoma
@ lamu | tara .26; pom .46
? b: What do you remember? What colour is the missing wool? | w-blue:blue | w-red:red | w-green:green
n: In November, they came to Kenya, to a very old town by the sea.
x: There are no cars! Only little streets, and boats, and donkeys!
@ lamu | tara .26; pom .46; amani .76 < cheer
q: Jambo! That means hello. And karibu! That means welcome. I am Amani.
b: Jambo! Karibu! I want to say them all day. Karibu, karibu, karibu!
q: You are just in time. We have a festival. There is a boat race, and a donkey race!
= q: Which race do you want to see? | boat:the boats | donkey:the donkeys
1 n: The white sails leaned into the wind. The fastest boat was as quick as a seagull.
1 b: I could do that. If I did not have to stop for lunch.
2 n: One donkey ran like the wind. One donkey stopped, to eat somebody's hat.
2 b: That donkey and I would be good friends.
> hop 0 0
@ lamu | tara .26; pom .46; amani .7 <; ngoma .87 *1.6
q: Do you hear that? That is a ngoma. It is our word for a drum. And for a dance, too!
x: One word for both? Because you cannot hear the one without doing the other!
q: My friends and I have a secret drum game. Festival ears on! Long, or short? You play it back.
> beats 0 0
@ lamu | tara .26 cheer; pom .46 cheer; amani .7 < cheer; ngoma .87 *1.6 | sparkle
n: Boom, boom, tap! And from a roof, far away, somebody answered. Tap, tap, boom!
q: That is not one of my friends. Who is playing?
x: It is her! The magpie! She wants to play with us!
> beats 1 1
@ lamu | tara .26; pom .46; amani .7 <; invite .86 ^140
n: When they got to the roof, she was gone. But there lay the golden letter. She had left it for them.
q: Dear Amani! They want my drum! Yes, yes, yes!
? q: What did we learn? What does karibu mean? | bunting:welcome | bed:good night | fish:fish
b: This time, she gave the letter back. I think that she is starting to like us.
# The Band That Lost Its Beat | shakers
@ rio | tara .26; pom .46
? b: What do you remember? What did the magpie play? | ngoma:a drum | bell:a bell | p-flute:a flute
n: The new year had begun. And in Brazil, it was carnival! The street was full of colours.
x: Everybody is dancing! Pom, your bottom is dancing, too!
b: I cannot stop it! It has never done this before!
@ rio | tara .26; pom .46; davi .76 < worry
s: Oi! That means hi! I am Davi. Our band has lost its beat. Everybody plays, but nobody plays together!
n: And really. It sounded like a kitchen falling down the stairs.
s: Festival ears on! The biggest drum is the heart of the band. Boom. Boom. All the others listen to it.
> beats 0 1
@ rio | tara .26 cheer; pom .46; davi .7 < cheer; shakers .87 *1.2 | sparkle
n: Boom. Boom. And then the shakers, chicka, chicka. And then the little drums. It was music!
s: That is it! That is it! Now the whole street has one heart!
= s: What do you want to play? | ngoma:a drum | shakers:the shakers
1 n: Tara played the drum. She could feel it in her tummy, and in her toes.
1 x: Boom! It is like a giant, who is walking in slippers.
2 n: Tara shook the shakers. They sounded like rain on a tin roof.
2 x: Chicka, chicka! My arms want to do this forever!
> flagpaint 0 0
@ rio | tara .26; pom .46; davi .76 < cheer | sparkle
s: Your letter? A black and white bird gave it to me. She said, I wish you a nice party.
x: She said that? How did she sound?
s: Like somebody who is not going to a party.
? s: What did we learn? Who is the heart of the band? | ngoma:the biggest drum | bell:a small bell | cat:a cat
n: Six letters. Six friends. The post was done. But Tara did not feel done at all.
x: Pom? We have to find one more friend.
# The Party for One | feather
@ festtown | tara .3 worry; pom .62 < sad
? b: What do you remember? What did the bird say to Davi? | bunting:have a nice party | bed:go to bed | fish:give me fish
n: One year was over. They were back in Wobbleton. Tomorrow was the great parade.
b: The ribbons are gone! The little flags are gone! Somebody has taken them!
x: Look. Blue wool. It goes up into the old tree.
> build 0 0
@ festtown | tara .3; pom .5; partynest .84 ^235 *1.5; flick .84 ^300 < sad | leaves
n: High up in the tree was a nest. It had ribbons, and flags, and one small paper mask.
x: It is a festival. A tiny festival. For one.
d: Go away! I did not want your big silly parade! I have my own!
b: Festival ears on, Tara. Sometimes a bird says one thing, and means another.
= x: What shall I say to her? | ui-heart:It is so pretty. | ui-ear:Are you sad?
1 x: It is so pretty. You must have worked on it for a long time.
1 d: The whole year. Nobody has ever looked at it before.
2 x: Are you sad?
2 d: No! Yes. A bit. More than a bit.
d: I opened all the letters. I looked for my name. Arif. Omar. Hana. Killa. Amani. Davi. Never Flick.
n: It was very quiet in the tree. Tara had never thought of that. Not once.
> sentence 0 0
@ festtown | tara .4; pom .22; flick .72 <
x: I am sorry, Flick. We looked at the whole world. And we did not look up.
d: And I am sorry about the letters. And the ribbons. And the wool. And one sandwich.
b: That was you?
n: Then Tara took a piece of paper. It was not golden. But she wrote it with her very best letters.
x: Dear Flick. Please come to our festival. It is not complete without you.
? b: What did we learn? What did Flick want? | invite:an invitation | drum:a new drum | cake:a big cake
@ festtown | tara .4 cheer; pom .22 cheer; flick .72 < cheer | sparkle
n: Flick read it. Then she read it again. Then she read it upside down. It was still true.
d: It says Flick! It really says Flick! Can I bring my own flags?
# The Great Festival Parade | medal
@ bigparade | tara .3; pom .5; flick .72 < | stars
? b: What do you remember? Who is the last guest? | flick:Flick | dog:a dog | robot:a robot
n: The big night was here. And from all over the world, the friends came.
b: Oh dear! Everybody is here at once! Who comes from where? Tara, help me!
> friends 0 0
@ bigparade | arif .13 *.95; omar .29 *.95; hana .45 *.95; killa .6 *.95; amani .75 *.95; davi .9 *.95 | stars
? x: Who said Shubho Noboborsho? | arif:Arif | hana:Hana | davi:Davi
? x: Who said Jambo? | amani:Amani | omar:Omar | killa:Killa
? x: Who folded a paper crane? | hana:Hana | davi:Davi | arif:Arif
n: Arif brought the tiger. Omar brought his paints. Hana brought ten cranes. And one potato.
n: Killa brought the cloth, and Fluff. Amani and Davi brought the drums. And everybody brought a song.
> steps 5 1
@ bigparade | tara .3; pom .5; flick .72 < worry | stars
d: Everybody has something from home. I have only got an old nest.
x: But Flick! You are the only one who has been to all six countries. You know the way for everybody!
= x: What should Flick do in the parade? | bunting:carry the flags | p-lantern:carry the light
1 n: So Flick flew in front, with all the little flags behind her. Nobody had ever seen such a long tail.
1 d: Make way! Make way! The flags are coming!
2 n: So Flick flew in front, with a lantern in her claws. And everybody followed her light.
2 d: This way! Follow me! Mind the donkey!
> beats 1 1
@ bigparade | tara .16 cheer *.95; arif .32 cheer *.95; hana .47 cheer *.95; amani .62 cheer *.95; davi .77 cheer *.95; flick .9 ^260 cheer | stars sparkle
n: Boom. Boom. The big drum began. And then they all danced, down the whole long street.
v: La la la! See? It is the same in every country!
y: Fluff, no! That is not a scarf! That is the mayor!
@ bigparade | tara .2; pom .38; omar .56 <; killa .7 <; fluff .87 < *1.5 | stars sparkle
? b: The last question. What makes a festival complete? | ui-heart:everybody is there | cake:only the cake | ui-lock:a locked door
b: A whole year of post. And not one letter lost. Well. Not for long.
@ bigparade | tara .34; pom .52; flick .7 < | stars
n: Later, when the lanterns were low, the three of them sat on the old tree. Flick was in the middle.
d: Tara? Next year, can I help to write the invitations?
x: Yes. And first of all, we will look up.
n: And the wind came round the corner, very softly. This time, it only wanted to listen. Good night.
`];
STEPS_OF.push(
  [[['tigermask', 'We painted a mask.'], ['paintegg', 'We painted an egg.'], ['crane', 'We folded a crane.']], [['invite', 'The letters flew away.'], ['feather', 'We found a feather.'], ['owl', 'We read the pictures.']]],
  [[['wishbamboo', 'We hung up a wish.'], ['fluff', 'We found Fluff.'], ['ngoma', 'We played the drum.']], [['shakers', 'The band found its beat.'], ['flick', 'We found Flick.'], ['bunting', 'The parade began.']]]);
