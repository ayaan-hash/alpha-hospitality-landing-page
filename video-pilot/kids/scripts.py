"""The ten scripts. Everything runs in order; times come from the real speech, so nothing drifts.
say(who, text) | sing(tune, chords) | ask(seconds): music thins out while the child answers | cue(name, sound): a moment the animation uses | big(text, colour)
Tune: word:note/beats+note/beats, notes c d e f g a b C D E (capitals are the higher octave)."""
say = lambda who, text, **k: dict(k='say', who=who, text=text, **k)
sing = lambda tune, chords, who='all': dict(k='sing', tune=tune, chords=chords.split(), who=who)
ask = lambda s=1.7: dict(k='ask', s=s)
cue = lambda name, sfx='', snap=.25: dict(k='cue', name=name, sfx=sfx, snap=snap)
gap = lambda s: dict(k='gap', s=s)
big = lambda text, col: dict(k='big', text=text, col=col)
quiet = lambda on: dict(k='quiet', on=on)
Y, P, B, G, V, R, O, W = '#ffd428', '#ff6fa8', '#2f9cf5', '#4cc23a', '#a27bff', '#ff4d55', '#ff8a1f', '#ffffff'

EP = {
'hide': dict(title=["WHO'S", 'HIDING?'], key=0, bpm=120, prog='C F C G', items=[
    cue('open', 'rustle'), say('dotty', 'Ooh! A wiggly tail!'), cue('s1'), sing("Who's:g/.5 hiding:e/.5+e/1 who's:g/.5 hiding:e/.5+e/1 who:a/1 can:a/.5 it:g/.5 be:e/2", 'C C F C'),
    say('dotty', "It's pink! Can you guess who?"), cue('w1', 'rustle'), ask(), cue('r1', 'pop boing'), big('ROSIE!', P), say('rosie', "Peekaboo! It's me!"),
    cue('l2', 'rustle'), say('dotty', 'Look! A little red cap!'), ask(1.4), cue('r2', 'pop slide'), big('BOBBY!', B), say('bobby', 'Peekaboo! Whoa, whoa, whoa!'), cue('fall', 'bonk'), gap(.45),
    cue('l3', 'rustle'), say('dotty', 'This one is green! Who is it?'), ask(), cue('r3', 'boing'), big('A FROG!', G), say('frog', 'Ribbit!'), say('dotty', "Hee hee! You're not a duck!"),
    cue('boo', 'pop'), say('olive', 'Boo!'), cue('jump', 'slide'), gap(.6), say('dotty', 'Again! Again!'), gap(.25)]),

'egg': dict(title=["WHAT'S IN", 'THE EGG?'], key=2, bpm=120, prog='C Am F G', items=[
    cue('open', 'wobble'), say('dotty', "Wobble, wobble! What's inside?"), sing('Tap:g/.5 tap:g/.5 little:C/.5+a/.5 egg:g/1 who:e/1 will:f/.5 come:g/.5 out:a/1 of:b/.5 you:C/1.5', 'C C F G'),
    cue('c1', 'crack'), ask(1.3), cue('r1', 'crack pop'), say('chick', 'Cheep cheep!'), big('A CHICK!', '#ffb400'), say('dotty', 'A baby chick!'),
    cue('l2', 'knock'), say('dotty', "Knock, knock! Who's there?"), cue('c2', 'crack'), ask(1.4), cue('r2', 'crack pop'), big('A TURTLE!', G), say('turtle', 'Hello.', speed=.62), say('dotty', 'A sleepy turtle!'),
    cue('l3', 'thud'), say('dotty', 'Whoa! That is a big egg!'), cue('c3', 'crack'), ask(1.8), cue('r3', 'crack boing'), big('A DINOSAUR!', V), say('dino', 'Rawr!'), cue('hic', 'hic'), gap(.7), say('dotty', 'Aww! A baby dinosaur!'),
    cue('l4', 'wobble'), say('dotty', 'Oh! One more egg!'), gap(.25)]),

'moo': dict(title=['WHO SAYS', 'MOO?'], key=-2, bpm=112, prog='C G C G', items=[
    cue('open', 'knock'), say('cow', 'Moooo!'), say('dotty', 'Who says moo?'), sing('Who:g/1 is:g/.5 in:a/.5 the:g/.5 barn:e/1.5 open:f/.5+f/.5 up:a/1 the:g/.5 door:C/1.5', 'C C F G'),
    cue('w1', 'knock'), ask(1.5), cue('r1', 'creak pop'), big('A COW!', '#7a4a2a'), say('cow', 'Moooo!'), cue('x1', 'creak'),
    say('sheep', 'Baaa!'), say('dotty', 'And who says baa?'), ask(1.6), cue('r2', 'creak boing'), big('A SHEEP!', B), say('sheep', "Baaa! That's me!"), cue('x2', 'creak'),
    say('pig', 'Oink, oink!'), say('dotty', 'Oink? Who is it?'), ask(1.5), cue('r3', 'creak pop'), big('A PIG!', P), say('pig', 'Oink!'), cue('x3', 'creak'),
    say('giant', 'MOOOO!'), cue('shake', 'thud'), say('dotty', 'Wow! A giant cow?'), ask(1.2), cue('r4', 'creak squeak'), say('bobby', 'Moo!'), say('dotty', "Bobby! You're a duck!"), cue('x4', 'creak'), gap(.25)]),

'mud': dict(title=["WHO'S", 'MUDDY?'], key=0, bpm=124, prog='C C F G', items=[
    cue('open', 'splat'), say('dotty', 'Splat! So much mud!'), sing('Splish:C/.5 splash:g/.5 wash:C/.5 wash:g/.5 rub:a/.5 a:a/.5 dub:g/1 who:e/1 is:f/.5 under:g/.5+a/.5 the:b/.5 mud:C/1.5', 'C F C G'),
    cue('w1', 'rain'), ask(1.7), cue('r1', 'chime pop'), big('PINK!', P), say('rosie', "It's me, Rosie!"),
    cue('l2', 'squelch'), say('dotty', 'Who is this one?'), cue('w2', 'rain'), ask(1.7), cue('r2', 'chime pop'), big('BLUE!', B), say('bobby', 'All clean!'), cue('slip', 'slide splat'), gap(.6), say('bobby', 'Oops!'),
    cue('l3', 'squelch'), say('dotty', 'One more! Is it a duck?'), cue('w3', 'rain'), ask(1.9), cue('r3', 'chime boing'), big('A PIG!', '#ff5c93'), say('pig', 'Oink! I love mud!'),
    cue('splat', 'whoosh splat'), gap(.5), say('dotty', 'Hey! Now I am muddy!'), gap(.3)]),

'freeze': dict(title=['DANCE...', 'FREEZE!'], key=3, bpm=128, prog='C Am F G', items=[
    cue('d1'), sing('Wiggle:g/.5+g/.5 wiggle:a/.5+a/.5 wiggle:g/.5+g/.5 and:e/.5 dance:C/1.5', 'C F C', 'dotty'), gap(.45),
    cue('f1', 'freeze'), quiet(True), big('FREEZE!', B), say('dotty', "Freeze! Don't move!"), ask(1.5), quiet(False),
    cue('d2'), say('dotty', 'Now jump!'), sing('Jump:C/1 jump:a/1 jump:C/1 up:a/.5 and:b/.5 down:C/1.5', 'F F G C', 'dotty'), gap(.45),
    cue('f2', 'freeze'), quiet(True), big('FREEZE!', V), say('dotty', 'Freeze! Shhh.'), ask(1.2), cue('wob', 'wobble'), gap(.9), cue('fall', 'bonk'), say('bobby', 'Oopsie!'), quiet(False),
    cue('d3'), say('dotty', 'Spin around!'), sing('Round:g/.5 and:g/.5 round:a/.5 and:a/.5 round:b/.5 we:b/.5 go:C/2', 'C F G C', 'dotty'), gap(.45),
    cue('f3', 'freeze'), quiet(True), big('FREEZE!', O), say('dotty', 'Freeze!'), ask(1.0), say('plum', 'Ah. Ah. Ah.'), cue('sneeze', 'sneeze'), say('plum', 'Achoo!'), cue('tumble', 'bonk slide'), gap(.6), quiet(False), say('dotty', 'Bless you! Dance again!'), gap(.2)]),

'size': dict(title=['BIGGEST', 'SPLASH!'], key=2, bpm=120, prog='C F C G', items=[
    cue('j0', 'slide'), gap(.55), cue('s0', 'splashm'), say('dotty', 'Splash! Who can make the biggest one?'), sing('One:c/.5 two:e/.5 three:g/1 jump:C/1 in:a/1 splish:g/.5 splash:g/.5 splish:a/.5 splash:b/.5 make:C/.5 it:C/.5 big:C/1.5', 'C F G C'),
    cue('l1'), say('bobby', "Me first! I'm so big!"), cue('j1', 'slide'), gap(.7), cue('s1', 'plip'), big('tiny splash', B), gap(.5), say('dotty', 'Hee hee! A tiny splash!'),
    cue('l2'), say('rosie', 'My turn!'), cue('j2', 'slide'), gap(.7), cue('s2', 'splashm'), big('BIG SPLASH!', P), gap(.3), say('dotty', 'Ooh! A big splash!'),
    cue('l3', 'squeak'), say('baby', 'Me! Me! Me!'), say('dotty', 'But you are so little! Tiny or big?'), ask(1.6), cue('j3', 'slide'), gap(.85), cue('s3', 'splashl thud'), big('GIANT SPLASH!', V), gap(1.4), say('baby', 'Again!'), gap(.25)]),

'mix': dict(title=['RED +', 'YELLOW = ?'], key=-1, bpm=116, prog='C F G C', items=[
    cue('open', 'boing'), say('dotty', 'Red and yellow! What will they make?'), sing('Mix:g/.5 mix:g/.5 mix:a/.5 it:a/.5 up:g/1 what:e/.5 will:f/.5 it:g/1 be:C/2', 'C F G C'),
    ask(.8), cue('j1', 'slide'), gap(.5), cue('m1', 'splashm chime'), big('ORANGE!', O), say('snowy', "I'm orange!"),
    cue('w1', 'rain'), gap(.5), cue('p2', 'squelch'), say('dotty', 'Blue and yellow! What will they make?'), ask(1.4), cue('j2', 'slide'), gap(.5), cue('m2', 'splashm chime'), big('GREEN!', G), say('snowy', "I'm green, like a frog! Ribbit!"),
    cue('w2', 'rain'), gap(.5), cue('p3', 'squelch'), say('dotty', 'Red and blue! What will they make?'), ask(1.4), cue('j3', 'slide'), gap(.5), cue('m3', 'splashm chime'), big('PURPLE!', V), say('snowy', 'Purple!'),
    cue('shake', 'wobble'), gap(.8), cue('splat', 'splat'), say('dotty', 'Hey! Now I have spots!'), gap(.3)]),

'pop': dict(title=['POP!', '1 2 3 4 5'], key=4, bpm=118, prog='C Am F G', items=[
    cue('p0', 'pop'), say('dotty', 'Pop! Bubbles! Pop them with me!'), sing('Pop:C/.5 pop:C/.5 pop:a/.5 the:a/.5 bubbles:g/1+g/1 count:f/.5 the:f/.5 little:e/.5+e/.5 fish:g/2', 'C F C G'),
    cue('p1', 'pop'), big('1', Y), say('dotty', 'One!'), gap(.45), cue('p2', 'pop'), big('2', P), say('dotty', 'Two!'), gap(.45), cue('p3', 'pop'), big('3', B), say('dotty', 'Three!'), gap(.45), cue('p4', 'pop'), big('4', G), say('dotty', 'Four!'), gap(.35),
    cue('l5', 'wobble'), say('dotty', 'Ooh, a great big bubble! What comes after four?'), ask(1.8), cue('p5', 'pop boing'), big('5', V), say('dotty', 'Five! Oh! Bobby!'), say('bobby', "Hello! I'm a fish!"),
    sing('One:c/.5 two:d/.5 three:e/.5 four:f/.5 five:g/1 swimming:a/.5+a/.5 in:g/.5 the:f/.5 deep:e/.5 blue:d/.5 sea:c/1.5', 'C C F C'), cue('l6', 'bubbles'), say('dotty', 'More bubbles! Get ready!'), gap(.2)]),

'fruit': dict(title=['GUESS THE', 'FRUIT!'], key=1, bpm=122, prog='C G F C', items=[
    cue('open', 'boing'), say('plum', 'I am so hungry!'), sing('Yum:g/.5 yum:g/.5 yummy:a/.5+a/.5 fruit:g/1 what:e/1 is:f/.5 in:f/.5 the:g/.5 basket:a/.5+b/.5 today:C/.5+C/1', 'C F G C'),
    cue('l1', 'rustle'), say('dotty', "It's long and yellow. What is it?"), ask(1.6), cue('r1', 'pop boing'), big('BANANA!', '#ffc400'), say('plum', 'Banana!'), cue('e1', 'crunch'), gap(.6),
    cue('l2', 'rustle'), say('dotty', "It's round, red and crunchy!"), ask(1.6), cue('r2', 'pop boing'), big('APPLE!', R), say('plum', 'Apple!'), cue('e2', 'crunch'), gap(.6),
    cue('l3', 'thud'), say('dotty', "It's big and green, and pink inside!"), ask(1.7), cue('r3', 'boing thud'), big('WATERMELON!', G), say('plum', 'Watermelon!'), cue('e3', 'crunch'), gap(.9), cue('hic', 'hic'), gap(.6), say('dotty', 'Plum! You ate it all!'), cue('hic2', 'hic'), gap(.5), say('plum', 'More, please!'), gap(.25)]),

'night': dict(title=['SHHH...', 'GOODNIGHT'], key=-3, bpm=84, prog='C F C G', soft=True, items=[
    cue('open', 'chime'), say('dotty', 'Shhh. It is sleepy time.'), sing('Goodnight:g/1+e/1 goodnight:a/1+g/1 close:e/.5 your:f/.5 little:g/.5+f/.5 eyes:e/2', 'C F C'),
    cue('y1', 'chime'), say('rosie', 'Night night.'), cue('z1'), gap(.3), cue('y2'), say('bobby', 'Night night.'), cue('z2', 'snore'), gap(1.2),
    say('dotty', 'Who is still awake?'), ask(1.7), cue('up', 'pop'), big('PLUM!', V), say('plum', 'Me! I want to play!'), say('dotty', 'Shhh. Lie down, Plum.'), cue('z3', 'chime'), 
    sing('Stars:C/1 are:b/.5 shining:a/.5+g/.5 in:e/.5 the:f/.5 sky:g/2.5', 'F C G', 'dotty'), cue('yawn'), say('dotty', 'Now I am not', speed=.72), say('dotty', 'sleepy', speed=.6), cue('z4', 'chime'), gap(1.6)]),
}
