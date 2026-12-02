// The Reactor's dictionary: common English words a player can chain with.
// Every word is validated against this list, so feedback is always honest:
// a word is either in the Reactor's dictionary or it is not a word here.
export const WORDS = [
  'apple','apricot','anchor','animal','answer','arrow','artist','autumn','avenue','alarm',
  'banana','basket','battle','beacon','bridge','breeze','butter','button','bubble','branch',
  'candle','canyon','castle','cheese','cherry','circle','cloud','coffee','comet','copper',
  'dragon','dream','desert','dinner','doctor','dolphin','domino','donkey','drawer','drizzle',
  'eagle','earth','echo','engine','evening','emerald','envelope','eraser','escape','estate',
  'falcon','feather','fiddle','forest','fossil','fountain','foxglove','freeze','friend','frost',
  'garden','gentle','ginger','glacier','golden','gorilla','grape','gravity','guitar','gutter',
  'hammer','harbor','harvest','hazel','helmet','heron','holiday','honey','horizon','horse',
  'icicle','igloo','inkwell','insect','island','ivory','iron','idea','image','index',
  'jacket','jasmine','jewel','jigsaw','jungle','junior','juniper','journey','judge','juice',
  'kettle','kindle','kingdom','kitten','kiwi','knight','koala','kangaroo','kernel','kite',
  'ladder','lantern','laugh','lavender','lemon','leopard','letter','library','lightning','lily',
  'magnet','mango','maple','marble','meadow','melon','meteor','mirror','monkey','moonlight',
  'napkin','narrow','nectar','needle','nest','nettle','nickel','night','noble','noodle',
  'oasis','ocean','octopus','olive','omelette','onion','opal','orange','orbit','orchard',
  'paddle','palace','panda','paper','parrot','pebble','pencil','pepper','picnic','pigeon',
  'quail','quartz','queen','quest','quilt','quiet','quiver','quota','quote','quokka',
  'rabbit','raccoon','rainbow','raven','ribbon','river','rocket','robin','rose','ruby',
  'saddle','sailor','salmon','sapphire','saturn','scarf','school','season','secret','shadow',
  'tiger','timber','tinsel','toast','tomato','topaz','tornado','tortoise','tower','tulip',
  'umbrella','uncle','uniform','union','universe','uplift','upper','urban','urgent','utensil',
  'valley','vanilla','velvet','venture','vessel','victory','village','vine','violet','violin',
  'waffle','walnut','walrus','wander','water','wave','meadowlark','willow','window','winter',
  'xenon','xylem','xylophone',
  'yak','yarn','year','yellow','yesterday','yoga','yogurt','yolk','young','youth',
  'zebra','zenith','zephyr','zero','zigzag','zinnia','zipper','zone','zoom','zucchini',
  'sunset','sunrise','starlight','snowflake','thunder','trout','willow',
  'bottle','cattle','little','middle','puzzle','riddle','saddleback','noodle',
  'table','cable','fable','stable','cradle','handle','candlelight','sample','simple','temple',
  'purple','turtle','circle','miracle','article','particle','bicycle','recycle','uncle',
  'angle','jungle','single','tangle','eagle','beagle','struggle','snuggle','sparkle','twinkle',
  'planet','blanket','magnet','helmet','velvet','scarlet','violet','wallet','mallet','ballet',
  'river','silver','clever','never','fever','lever','driver','flower','shower','tower',
  'winter','summer','dinner','winner','banner','manner','hammer','copper','pepper','paper',
  'tiger','spider','cider','ladder','powder','thunder','wonder','border','shoulder','soldier',
  // Second shelf (added in revision): echo-friendly words and everyday chain links,
  // so common last letters (E, R, T, Y, S) always have somewhere to go.
  'tent','toast','tart','treat','trumpet','tempest','level','radar','rotor','kayak','pop','eye',
  'gardenia','aurora','algebra','umbrella','sauna','plaza','pizza','extravaganza',
  'ease','eerie','elite','elope','essence','eclipse','educate','effective','effort','egret',
  'yummy','yearly','yeasty','yappy','yawny','yesterday','yodel','yonder','yourself',
  'sass','seas','success','stress','glass','grass','class','cross','dress','press','bliss',
  'riverbank','evergreen','nevertheless','riverside','earthquake','everyday','yesteryear',
  'notebook','kindergarten','nightlight','timetable','east','west','nest','rest','best','test',
  'harvest','forest','honest','modest','request','sunset','outlet','violet','scarlet','target',
  'market','blanket','pocket','ticket','bucket','cricket','helmet','magnet','planet','comet',
];

/** Words the Reactor can open a round with: friendly starters ending in common letters. */
export const STARTERS = [
  'planet','garden','rocket','sunset','bridge','candle','meadow','tiger',
  'orange','castle','river','puzzle','lantern','harbor','window','falcon',
];

/** A fast lookup set built once from WORDS (duplicates removed). */
export const WORD_SET = new Set(WORDS);
