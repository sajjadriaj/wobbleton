'use strict';
/* The Lantern of 1001 Stories: six old tales from the Arabian Nights, told again for small children.
   Same rows as tales.js, and three more:
   ? O: question | right picture | wrong | wrong      a memory question (picture, or picture:words)
   = O: question | picture:words | picture:words      a choice; rows that start with 1 or 2 are only played after that choice */
Object.assign(WHO, { Z: ['Zaya', 'zaya'], S: ['Sinbad', 'sinbad'], r: ['Mother Roc', 'roc'], h: ['Chick', 'chick'], a: ['Ali Baba', 'alibaba'], V: ['Captain Grumbo', 'thief'], G: ['Genie', 'genie'], E: ['Fisherman', 'fisher'], I: ['Princess Noor', 'princess'], U: ['Aladdin', 'aladdin'], J: ['Little Light', 'jinni'] });
QUEST.lamp = ['Lantern Quest', `
# The Lantern Goes Dark | starlamp
@ evening | rafi .3; tamu .56 < sit; olo .8 < | fireflies
N: One warm evening, Rafi, Tamu and Olo the owl were looking for the first star.
R: There it is! No, wait. It is coming closer!
N: Down it floated, down, down, down. It was a flying carpet. And on it sat a girl.
@ evening | rafi .2; tamu .38; carpet .7 ^30 *1.3; zaya .7 ^110 < wave | sparkle
Z: Hello! I am Zaya. Please, can you help me? My lantern is going out!
T: A lantern shaped like a star. I have never seen one like that.
Z: My great, great grandmother told one thousand and one stories. Every story made one star shine.
Z: But nobody has told the old stories for a long time. Now six lights have gone dark.
R: What happens when the last light goes out?
Z: Then nobody will remember the stories. Not ever again.
O: Then we must go inside the stories, and wake them up. A job for a detective!
> gone 0 0
@ rooftop | zaya .3; rafi .5; tamu .72 <; starlamp .4 ^10
N: Whoosh! The carpet carried them over the sea, to a city with blue roofs.
Z: This is my home. From up here, you can see where every story begins.
O: Listen well, team. A good detective uses two big things. Eyes and ears.
O: Here is your first clue to remember. The lantern has six dark lights. Six!
> jars 0 0
@ rooftop | zaya .3; rafi .5; tamu .74 <; carpet .5 ^300 *1.2
Z: The carpet only flies if you count for it. It is very proud of its numbers.
R: Come on, carpet. One, two, three!
> fly 3 0
@ harbour | zaya .24; rafi .4; tamu .58; olo .8 < ^120
N: They landed next to the sea. It smelled of salt, and oranges, and adventure.
? O: Detective question! What shape is the lantern? | starlamp:a star | ball:a ball | moon:a moon
? O: And what carried us here? | carpet:a carpet | boat:a boat | bus:a bus
N: Then a very loud voice shouted across the water.
S: Ahoy! Who wants to sail to an island that is not on any map?
Z: That is Sinbad the sailor! Our first story is starting.
R: An island that is not on any map? How can that be?
# The Island That Woke Up | carpet
@ harbour | zaya .2; rafi .34; tamu .5; sinbad .76 <
? O: What do you remember? Who shouted across the water? | sinbad:Sinbad | genie:a genie | rafi-stand:Rafi
S: I am Sinbad! I have sailed the seven seas. I got lost in all of them.
T: That does not make me feel better about the boat.
S: First we must load the ship. Three things that float, and nothing that sinks!
> sink 0 0
@ harbour | sinbad .7 <; zaya .2; rafi .36; tamu .52
O: Detective ears on! Listen for what the island does. Something about it is strange.
S: Up with the sail! Read me the words, and off we go.
> gap 0 0
@ whaleisle | sinbad .24; zaya .42; rafi .6; tamu .8 <
N: After three days, they saw a little green island, all alone in the sea.
S: Land! Who is hungry? I will make a fire, and cook my famous soup.
R: The ground is so smooth here. And it is warm.
T: My paws feel something. Boom, boom. Boom, boom.
= S: What shall we put in the soup? | corn:sweet corn | shoe:an old shoe
1 S: Sweet corn! Yellow and yummy. This will be the best soup on the sea.
1 T: It smells wonderful. Even the island seems to be sniffing.
2 S: An old shoe? Ha! I like you. It will taste of adventure. And feet.
2 T: It smells terrible. Even the island is wrinkling its nose.
@ whaleisle | sinbad .24; zaya .42; rafi .6 worry; tamu .8 < | shake
N: Then the ground went up. And the ground went down. And the island sneezed!
Z: Islands do not sneeze!
R: Sinbad! This is not an island. It is a whale!
S: That is why it was not on any map!
> echo 0 0
@ whaleisle | sinbad .24; zaya .4; rafi .56; tamu .76 < | bubbles
N: They sang the whale's own song, soft and low. And the great whale stopped shaking.
N: She had been asleep for so long that trees had grown on her back.
T: We are sorry that we woke you up. We put the fire out, look.
N: The whale blew water high into the air. That is how whales laugh.
? O: Detective question! What was the island really? | whale:a whale | turtle:a turtle | cloud:a cloud
@ nightsky | carpet .5 ^60 *1.5; zaya .4 ^130; rafi .56 ^130; starlamp .8 ^60 | stars sparkle
N: One light in the lantern woke up, as blue as the sea.
Z: One story is awake. Five more to go!
N: But the wind was getting stronger. And a huge shadow passed over the moon.
R: What has wings as big as a house?
# The Egg as Big as a House | rocegg
@ rocnest | sinbad .2; zaya .36; rafi .54; tamu .76 < | wind
? O: What do you remember? What passed over the moon? | roc:a huge shadow | plane:a plane | kite:a kite
N: The wind had blown them to the top of the highest mountain in the world.
S: What a strange white hill. It is so round, and so smooth.
Z: The last time you said that, it was a whale.
@ rocnest | sinbad .16; zaya .32; rafi .48; rocegg .76 *1.9
R: It is an egg! An egg as big as a house!
Z: Only one bird lays an egg like that. The giant Roc.
O: Detective ears on! Listen for the sound that comes from inside the egg.
T: Look. The egg is close to the edge. One big wind, and it will roll away!
> build 0 0
@ rocnest | sinbad .16; zaya .3; rafi .46; rocegg .74 *1.9 | wind
N: They built a little wall of stones. Push, push, push!
R: Shh. I can hear something. Knock, knock, knock.
S: Who is there?
Z: It is the egg, Sinbad. The chick wants to come out!
> hop 1 1
@ rocnest | zaya .2; rafi .36; tamu .54; chick .78 < cheer | sparkle
N: Crack! Out came a baby bird. A baby bird as big as a cow.
h: Mama?
S: No, no, no. I am not your mama. I have a beard.
h: Mama!
N: The chick loved Sinbad very much. It sat on him.
= Z: The chick is cold and hungry. What shall we give it first? | fish:some fish | sock:a warm sock
1 h: Yum! Yum! More fish, Mama Sinbad!
1 S: It ate the fish. And the bucket. Is that bad?
2 h: Warm! But only one foot is warm, Mama Sinbad.
2 S: It needs another sock. A sock as big as a boat!
> memory 0 0
@ rocnest | zaya .2; rafi .34; chick .52; roc .8 < | wind
N: Then the sky went dark. Two wings came down, wider than a street.
r: Who is sitting in my nest?
N: Everybody was very, very quiet. Even Sinbad.
R: We are friends. The wind was going to take your egg. So we built a wall.
r: A wall. For my egg. You did that?
h: Mama! Big Mama! These are my little mamas.
? O: Detective question! What sound came from inside the egg? | hammer:knock, knock | bell:ding, dong | drum:boom, boom
@ rocnest | zaya .2; rafi .36; tamu .54; roc .8 < cheer; chick .66 cheer | sparkle
r: You were kind when nobody was looking. I will not forget it.
r: Climb on my back. I will show you a secret valley, where the ground shines.
S: Shiny ground? I love shiny ground!
Z: Hold on tight. This story is not finished yet.
# The Valley of Shining Stones | crystal
@ gemvalley | sinbad .2; zaya .36; rafi .54; tamu .76 <; roc .9 < ^200 *.6 | sparkle
? O: What do you remember? Who took us here on her back? | roc:Mother Roc | pony:a horse | whale:a whale
N: Far down, between two tall cliffs, the ground was full of shining stones.
S: Red! Green! Blue! I will fill my hat. And my boots. And my trousers!
r: You may take one each. The valley gives one gift to every guest.
O: Detective ears on! How many stones may each guest take? Remember it!
> series 0 0
@ gemvalley | sinbad .3; zaya .5; rafi .66; tamu .84 <
N: Rafi chose a small blue stone. Zaya chose a green one, like a leaf.
N: And Sinbad? Sinbad walked very slowly. His trousers were clinking.
T: Sinbad. Why are you walking like a penguin?
S: No reason! Clink. I just love to walk like this. Clink, clink.
> party 0 0
@ gemvalley | sinbad .4 <; zaya .16; rafi .28; roc .78 < | shake
r: Now climb up. It is time to fly home.
N: The great bird flapped, and flapped, and flapped. But she could not fly up.
r: Somebody is too heavy.
N: Everybody looked at Sinbad. Clink, went his trousers.
= T: What should Sinbad do? | chest:keep them all | coin:keep only one
1 S: Keep them all? I tried! But look. We are still on the ground.
1 S: What good is a treasure, if I can never go home?
2 S: You are right. One is enough. My heart feels lighter already.
2 S: My trousers feel lighter, too.
@ gemvalley | sinbad .4 cheer; zaya .16; rafi .28; roc .78 < cheer; crystal .56 | sparkle
N: Out they came. Ten, twenty, thirty stones! And Sinbad kept the smallest one.
S: This one is my favourite. It looks like a very tiny egg.
r: Now you are light. Hold on to my feathers!
> fly 3 0
@ nightsky | roc .5 *1.1 ^30; sinbad .2; zaya .32; rafi .72; tamu .88 < | stars
N: Up they flew, through the clouds, and all the way to the desert.
? O: Detective question! How many stones may each guest take? | 1:one | chest:a hundred | hat:a hat full
Z: Look at the lantern! The second light is awake. It is as white as an egg.
S: This is where I say goodbye. Somewhere there is a sea that I have not been lost in yet.
R: Goodbye, Mama Sinbad!
N: Then Tamu lifted his nose. He could smell horses, and dust, and somebody's big moustache.
T: Hide! Somebody is coming!
# Open, Sesame! | key
@ caverock | rafi .14; zaya .28; tamu .42; thief 1.2>.78 <
? O: What do you remember? What did Sinbad hide in his trousers? | gem:shiny stones | fish:fish | cake:a cake
N: They hid behind a bush. Along came a man with a very big hat, and a very big moustache.
V: Forty robbers I had! Now there is only me. They all went home to their mums.
V: But I still have my secret cave. And nobody knows the magic words!
O: Detective ears on! Listen for the magic words. You will need them!
V: Ahem. Open, Sesame!
@ treasury | thief .7 <; chest .3 | sparkle
N: Rumble, rumble, rumble! The rock opened like a door.
V: Hello, my lovely gold! Did you miss me? Papa has brought you a new friend.
N: He put down one silver spoon. Then he said, close, Sesame, and rode away.
@ caverock | alibaba .7 <; rafi .2; zaya .36; tamu .52
N: Behind the next bush, somebody else was hiding.
a: Oh! Please do not tell him that I am here. I am Ali Baba. I only cut wood.
a: That man took my grandmother's spoon. It is all that I have from her.
Z: Then we will get it back. Do you remember the magic words, Rafi?
R: I was listening! I think that I know them.
> password 0 0
@ treasury | alibaba .7 <; rafi .3; zaya .46; tamu .16
N: Rumble, rumble! It worked! Inside, there was gold up to the roof.
a: All this gold belongs to other people. I only want one small spoon.
T: One small spoon, in a mountain of treasure. This is a job for sharp eyes.
> seek 0 0
@ treasury | alibaba .6 cheer; rafi .3 cheer; zaya .44; tamu .16 | sparkle
a: My spoon! Grandmother used it for her honey cakes. I can almost smell them.
N: But then, the big stone door closed. Boom! It was as dark as a boot.
= Z: Oh no! What shall we do first? | torch:look for a light | bell:shout for help
1 N: Zaya held up her lantern. Two little lights shone, one blue and one white.
1 R: Look! There is writing on the wall.
2 N: Help, they shouted. Help, help, help, said the cave. It was only the echo.
2 T: Shouting does not open doors. But thinking might.
a: The words! What were they? Open, barley? Open, bean? Open, cucumber?
R: Stop! I know it. I can read it, too.
> password 1 1
@ caverock | alibaba .6 cheer; rafi .3 cheer; zaya .44 cheer; tamu .16
N: Rumble, rumble! Out they ran, into the sunshine.
? O: Detective question! What did Ali Baba want from the cave? | silver:his spoon | chest:the gold | carpet:a carpet
a: Come to my house! There will be honey cakes for everybody.
N: But on the soft sand, they had left something behind. A long line of footprints.
N: And Captain Grumbo was very good at footprints.
# The Captain in the Jar | silver
@ market | alibaba .68 <; rafi .2; zaya .36; tamu .52
? O: What do you remember? What were the magic words? | p-boulder:Open, Sesame! | corn:Open, Barley! | cake:Open, Cake!
N: Ali Baba's house was in the middle of the busy market.
a: Honey cakes for everybody! But first, I must buy the honey.
O: Detective ears on! Listen for how many jars come to the house.
> shop 0 0
@ market | alibaba .2; rafi .36; zaya .52; thief .82 <
N: Then a man came to the door. He had a very big hat, and a very big moustache.
V: Good day! I am, um, an oil seller. Yes. Not a robber. Look at my five big jars!
T: He smells just like the man at the cave.
V: May I leave my jars here for the night? They are full of oil. And not of me.
a: Of course! You must be tired. Come and eat with us.
N: But when they turned around, the oil seller was gone. And one jar was giggling.
> jars 0 1
@ market | alibaba .2; rafi .36; zaya .52; tamu .74 <
Z: There! That is the jar. Oil does not giggle.
= R: How do we get him out? | feather:tickle him | honeycake:show him a cake
1 N: Rafi pushed a long feather into the jar. Tickle, tickle, tickle!
1 V: Hee hee hee! Stop! Ha ha! I am only oil! Hoo hoo!
2 N: Zaya held a warm honey cake over the jar. The jar began to sniff.
2 V: Is that honey? I mean, oil does not like honey. Well, maybe a little bit.
@ market | thief .68 < sad; alibaba .2; rafi .36; zaya .5
N: Pop! Out came Captain Grumbo, all covered in oil.
V: I give up. I am a terrible robber. My robbers left, and I eat dinner alone.
a: Did you take all that gold because you were lonely?
V: Gold does not talk back. But it does not talk at all.
a: I have twelve chairs, and only one of me. Sit down. The cakes are getting cold.
> share 0 0
@ market | thief .68 < cheer; alibaba .84 < cheer; rafi .2 cheer; zaya .36; tamu .52
N: After dinner, they made a plan. All the treasure had to go back to its owners.
V: This lamp is from the baker. This ring is from the lady with the goat.
> memory 0 1
@ market | thief .7 < cheer; alibaba .86 <; zaya .24; rafi .4; starlamp .55 ^40 | sparkle
? O: Detective question! How many jars did the captain bring? | 5:five | 2:two | 10:ten
V: Saying sorry forty times is hard work. But people smile at me now. It tickles!
Z: The third light! It is gold, like honey.
N: When the sun came up, they walked along the sea. And there sat an old man, with an empty net.
E: Nothing. Nothing. Nothing. And now, this funny old bottle.
R: Do not open it! Oh. He is opening it.
# The Genie Who Was Too Big | bottle
@ fishbeach | fisher .66 <; bottle .82; rafi .2; zaya .34; tamu .5
? O: What do you remember? What did the old man find? | bottle:a bottle | lamp:a lamp | shoe:a shoe
E: Three times I threw my net. First an old boot. Then a pot of mud. And now this.
E: Maybe there is something nice inside.
O: Detective ears on! Listen for how long the genie was in the bottle.
N: Pop! Out came smoke. It went up, and up, and up, until it touched the clouds.
@ fishbeach | genie .72 < *1.5; fisher .5; rafi .18 worry; zaya .3 | shake
G: Free! Free at last! Three hundred years in a bottle! And I am very, very cross!
Z: Why are you cross with us? We let you out!
G: For the first hundred years, I said, I will give gold to anyone who opens it. Nobody came!
G: For the next hundred years, I said, I will give three wishes. Nobody came!
G: Now I am so cross that I will turn you all into sardines!
T: Sardines are the small ones, aren't they?
N: Rafi's heart went bump, bump, bump. But he took a big breath. In, and out.
R: Mister Genie, I have a question first.
> echo 1 1
@ fishbeach | genie .72 < *1.5; fisher .5; rafi .2; zaya .34; bottle .56
R: You are as big as a mountain. And that bottle is tiny. I do not believe that you were in there.
G: What? Of course I was in there!
Z: Your big toe would not even fit.
O: Hoo hoo. I think they are playing a trick.
= Z: What should we say to him? | bottle:show us how | mouse:be small, like a mouse
1 G: Show you? Ha! Easy! Watch me, little sardines!
2 G: As small as a mouse? Ha! I can be smaller than a flea. Watch me!
N: The smoke went round, and round, and round. Down, down, down it went.
> steps 0 1
@ fishbeach | bottle .66 *1.4; fisher .5; rafi .2 cheer; zaya .34 cheer | sparkle
N: Zip! Into the bottle he went. And pop! Rafi put the stopper on.
G: Hey! That was a trick! Let me out! It smells of old feet in here!
E: Shall we throw it back into the sea?
R: Wait. He is only cross because he waited so long. I get cross when I wait, too.
Z: Genie, if we let you out, what will you do? Think about it.
G: I will, um. I will count to ten. And breathe. And I will not make sardines.
> silly 0 1
@ fishbeach | genie .72 < cheer; fisher .5 cheer; rafi .2 cheer; zaya .34 | sparkle
N: They opened the bottle. And this time, the genie came out nice and small.
G: One, two, three. In, and out. Oh! The crossness is getting smaller. It works!
G: Throw your net again, old man. This time, I will help.
N: The net came up full of silver fish, and one very surprised octopus.
? O: Detective question! How long was the genie in the bottle? | 300:three hundred years | 2:two days | 5:five weeks
Z: The fourth light! It is red, like a warm fire.
N: Then something flew across the moon. It had four legs, and it was made of wood.
# The Horse Made of Wood | pony
@ palace | princess .7 <; rafi .2; zaya .36; tamu .52
? O: What do you remember? What was flying across the moon? | pony:a wooden horse | roc:a big bird | bee:a bee
I: Did you see it? My horse! It flew away again, all by itself!
N: This was Princess Noor. She had oil on her nose, and a spanner in her belt.
I: I built it myself. It is made of wood, and wheels, and seven hundred tiny screws.
O: Detective ears on! There are two pegs on the horse. Listen for what each one does!
I: The peg on the right makes it go up. The peg on the left makes it come down.
R: And how does it stop?
I: That is a very good question. I am still working on that.
> pattern 0 1
@ palace | princess .7 <; pony .5 cheer; rafi .2; zaya .34
N: Clip, clop! The horse came down by itself, right into the fountain.
I: Poor thing. A wheel is loose. We need shapes that fit.
> build 0 1
@ palace | princess .8 <; pony .54; rafi .2 cheer; zaya .34
R: Can I ride it? Please, please, please?
I: You must listen very carefully. In the sky, there is nobody to ask.
= I: Where do you want to fly? | moon:up to the moon | boat:over the sea
1 N: Up they went, to the moon. It was so close that Rafi could almost tickle it.
1 R: Hello, Moon! Say hello to Nila and Moss for me!
2 N: Out they went, over the sea. A big whale blew water high into the air.
2 R: Look! It is our island! Hello, island!
> fly 3 1
@ nightsky | pony .5 ^150 cheer; rafi .47 ^265 worry; zaya .82 < ^20 | stars wind
N: But then the wind turned. The horse went up, and up, and up!
R: It will not stop! What did the princess say? Which peg? I have to remember!
O: Do not hurry. Close your eyes. Think of her voice.
> pegs 0 0
? O: Which peg makes the horse come down? | <:the left one | >:the right one | ^:the top one
@ palace | princess .7 < cheer; pony .5; rafi .24 cheer; zaya .36 cheer | sparkle
N: Click! Rafi turned the left peg. And softly, softly, the horse came down.
I: You listened! Even my teachers do not listen like that.
R: I was scared. But I could hear your words in my head.
I: Tomorrow I will build a stop button. A big, red one.
N: And then a trumpet played. Someone was running up the palace steps.
I: Oh no. It is my uncle, the Vizier. And he does not like machines.
# The Night Flight | feather
@ palace | princess .66 <; pony .84; rafi .2; zaya .36; tamu .5
? O: What do you remember? What did the princess build? | pony:a horse | train:a train | robot:a robot
I: My uncle says that princesses should sit still, and look at the flowers.
I: He locked my workshop. And tonight he will put my horse in the fire!
R: That is not fair!
T: Then we have until the moon is up. What do you need?
I: The golden key. It is somewhere in the garden, and the guards are listening.
O: Detective ears on! Listen for what the guards are afraid of.
> gone 0 1
@ palace | rafi .3; tamu .5; zaya .16 | dark
N: They tiptoed past the first guard. He was talking in his sleep.
N: No, no, he said. Not a mouse. Please, not a mouse!
= R: The second guard is awake! What now? | mouse:squeak like a mouse | cat:walk like a cat
1 Z: Squeak, squeak, squeak!
1 N: A mouse, shouted the guard, and he climbed up a tree, and stayed there.
2 N: They walked like cats. Soft paws, slow paws. Tamu was very good at it.
2 T: I have practised all my life.
> seek 0 1
@ palace | princess .66 < cheer; pony .84 cheer; rafi .2 cheer; zaya .36; key .5 ^40 | sparkle
I: You found the key! Now, quick! Up on the horse!
> fly 3 1
@ nightsky | pony .5 ^130 cheer *1.2; princess .47 ^265; rafi .2 ^20 cheer; zaya .8 < ^20 cheer | stars
N: They flew three times around the tallest tower. And all the city came out to look.
N: Look, they shouted. The princess made a horse that flies!
@ palace | princess .5 cheer; pony .74; rafi .2 cheer; zaya .34 cheer; tamu .9 <
N: The Vizier came out, too. His mouth was open, and no words came out.
I: Uncle, I can not sit still. I have too many ideas. Would you like to try it?
N: And do you know what he said? He said, may I sit in front?
> clock 0 1
@ palace | princess .7 <; pony .86; rafi .2; zaya .36; starlamp .5 ^40 | sparkle
? O: Detective question! What was the guard afraid of? | mouse:a mouse | tiger:a tiger | bee:a bee
Z: The fifth light! It is green, like the garden.
R: Only one more! Which story is it?
Z: The most famous one of all. But this lamp is not a lantern. It is small, and old, and dirty.
N: And in the market, a boy with holes in his shoes was having a very strange day.
# The Cave of Glowing Fruit | lamp
@ market | aladdin .7 <; rafi .2; zaya .36; tamu .52
? O: What do you remember? How many lights are still dark? | 1:one | 4:four | 6:six
U: Hello. I am Aladdin. Did you see a tall man with a long, long beard?
U: He says that he is my uncle. But my mother says that I do not have an uncle.
Z: What does he want from you?
U: He wants me to go into a cave, and bring him an old lamp. Only the lamp, he says.
T: Why does he not go himself?
U: He says that his knees hurt.
O: Detective ears on! Listen for what the man says about the lamp.
> listen 0 1
@ caverock | aladdin .5; rafi .2; zaya .34; tamu .72 <
N: At the cave, the man was already waiting. They heard his voice behind the rock.
N: Give me the lamp first, he said. Then I will help you out.
R: Aladdin, that does not sound right. A real friend helps you out first.
U: You are right. If I feel funny in my tummy, I should listen to it.
= Z: What should Aladdin do? | aladdin:go with friends | bell:tell a grown-up
1 U: I will not go alone. Will you come with me?
1 R: All of us! That is the best way to go anywhere.
2 U: I told the baker. She has very big arms, and she is standing right behind that rock.
2 Z: Good. Now there is somebody who knows where we are.
> hop 2 1
@ gemgarden | aladdin .3; rafi .46; zaya .62; tamu .82 < | sparkle
N: Deep under the ground, there was a garden. And on the trees, the fruit was glowing!
R: Red ones! Blue ones! They look like sweets.
T: They are as hard as stones. My tooth is quite sure about that.
> odd 0 1
@ gemgarden | aladdin .3; rafi .46; zaya .16; lamp .72 ^20
U: There is the lamp. It is so small, and so dusty. Why would anybody want it?
N: Then the man shouted, the lamp first! And when Aladdin said no, he rolled the stone shut.
N: But the baker was not happy about that. She chased him all the way to the sea.
? O: Detective question! What did the man say? | lamp:lamp first! | cake:cake first! | shoe:shoes first!
@ gemgarden | aladdin .34; rafi .5; zaya .18; tamu .8 <; lamp .64 | dark
R: It is dark, and the door is shut. What do we do now?
U: The lamp is dirty. I will just give it a little rub.
N: Rub, rub, rub. The lamp got warm. And then, it sneezed.
# Three Wishes | jinni
@ gemgarden | jinni .62 < ^60; aladdin .36; rafi .2; zaya .08; lamp .62 | sparkle
? O: What do you remember? What did the lamp do? | lamp:it sneezed | drum:it sang | pizza:it cooked
J: Achoo! Oh! Hello. Sorry. It is very dusty in there.
R: You are not big at all!
J: No. I am a very small light. But I can do three wishes. Only three.
O: Detective ears on! There are three wishes. Listen for the last one. It is the best!
U: Three wishes! I need to think. One of them must get us out of here.
J: Wish with me. Put the words in order, and the magic will understand.
> mixup 0 1
@ market | jinni .7 < ^60; aladdin .4 cheer; rafi .2 cheer; zaya .54 | sparkle
N: Whoosh! One wish was gone. And they were standing in the sunny market again.
U: Now I could wish for a palace. Or for a mountain of cake!
= J: What should he wish for? | house:a warm house | cake:a mountain of cake
1 N: And there stood a little house, with a blue door, and a bed for his mother.
1 U: She always sleeps on the floor. Now she will have the softest bed in the city!
2 N: And there stood a mountain of cake! It was so big that it had snow on top.
2 U: This is too much for me. Hey, everybody! Who is hungry? Come and eat with us!
> party 0 1
@ market | jinni .7 < ^60 sad; aladdin .4; rafi .2; zaya .54
N: Now there was only one wish left. The little light was very quiet.
R: What is wrong?
J: After the last wish, I go back into the lamp. It is dark in there. And I am all alone.
U: How long do you stay in there?
J: Until somebody finds me. The last time, it was one thousand years.
N: Aladdin looked at his old shoes. Then he looked at the little light.
> balance 0 1
@ market | jinni .62 < ^90; aladdin .4; rafi .22; zaya .1
U: I know my last wish. I wish that you are free.
J: Free? Me? But then there is nothing left for you!
U: Yes, there is. I will have a friend.
@ market | jinni .6 ^170 cheer *1.3; aladdin .4 cheer; rafi .22 cheer; zaya .78 cheer; starlamp .92 ^40 | sparkle
N: And the little light shone so brightly that the whole market turned gold.
? O: Detective question! What was the last wish? | jinni:to be free | shoe:new shoes | gem:shiny stones
Z: The sixth light! It is awake! All six are awake!
R: Then we did it! We saved the lantern!
N: But the lantern gave a little cough. And then, all the six lights went out.
Z: No! No, no, no! Why?
# The Story That Was Missing | medal
@ rooftop | zaya .18; rafi .34; tamu .72 <; olo .9 < ^60; starlamp .51 ^60 | dark
? O: What do you remember? What happened to the six lights? | moon:they went out | sun:they got hot | fish:they swam
Z: I do not understand. We woke up all the stories.
O: Let me think. One thousand and one stories. Hmm. One thousand, and one.
T: The old stories are one thousand. Then who has the one?
N: Rafi looked at the lantern. In the middle, there was one tiny, empty place.
R: Maybe it is waiting for a new story. One that nobody has told yet.
Z: But I only know the old ones!
R: Then we will make it together. What do we have? Let us remember everything!
> gone 0 2
? O: Who had a beard, and a baby bird on his head? | sinbad:Sinbad | fisher:the fisherman | genie:the genie
? O: Who hid inside a jar? | thief:Captain Grumbo | alibaba:Ali Baba | olo:Olo
? O: Who was cross for three hundred years? | genie:the genie | roc:Mother Roc | jinni:Little Light
@ rooftop | zaya .3; rafi .5; tamu .74 < | stars
Z: You remember all of it! Now start. Every story starts with the same words.
R: Once upon a time.
= R: Who is my story about? | tamu-stand:a brave tiger | zaya:a girl with a lantern
1 R: Once upon a time, there was a tiger who was brave. But he was a bit afraid of boats.
1 T: I am not. Well. Maybe a little bit.
2 R: Once upon a time, there was a girl who carried a star. And she shared it with everybody.
2 Z: Rafi. That is me!
N: And one little light woke up. It was very small, but it did not go out.
> steps 1 1
@ rooftop | zaya .3; rafi .46; tamu .62; genie .84 < ; jinni .16 ^150 | stars
R: She had many friends. They came when it was dark.
N: And as he said it, they came! The genie came, and Little Light came, over the roofs.
G: I counted to ten the whole way!
@ rooftop | sinbad .14; chick .3 cheer; alibaba .46; thief .62; princess .78 <; aladdin .92 < | stars
N: Sinbad came, with the chick on his head. And Ali Baba, and Captain Grumbo, with honey cakes.
S: Ahoy! We heard that there is a story, and that we are in it!
> dots 0 1
@ rooftop | zaya .3; rafi .5; tamu .7 <; starlamp .4 ^170 *1.3 | stars sparkle
R: And they told stories every night, so that the light never went out. The end.
N: And the lantern shone! Red, and blue, and green, and gold. And up in the sky, one new star.
Z: One thousand and one! That is your star, Rafi. It is made of your words.
? O: The last detective question. What makes a story live? | book:telling it | ui-lock:locking it up | rock:throwing it away
@ evening | rafi .34; tamu .58 sit <; olo .82 < | stars fireflies
N: The next evening, Rafi sat by the river, and looked for his star.
R: Good night, star. I will tell you another one tomorrow.
N: And you? You have a story, too. Close your eyes. How does it begin?
`];
/** What happened first? The pictures of Story Steps, in the right order: picture, words. */
const STEPS_OF = [[[['fisher', 'He threw his net.'], ['bottle', 'He found a bottle.'], ['genie', 'Out came the genie.']], [['jar', 'He hid in a jar.'], ['feather', 'The jar giggled.'], ['thief', 'He came out.']]],
  [[['whale', 'The island woke up.'], ['rocegg', 'The egg cracked.'], ['chest', 'The cave opened.']], [['bottle', 'The genie came out.'], ['pony', 'The horse flew away.'], ['lamp', 'The lamp sneezed.']]]];
