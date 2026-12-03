// Morphforge word lists, curated for this entry: common English words only.
// A forged step counts only when the new word appears in the list for its length.
const RAW4 = `
able acid aged aide airy also area army atom aunt auto away axis
baby back bail bait bake bald ball band bank bare bark barn base bash bask bath bats beam bean bear beat beef been beer bell belt bend bent best bets bias bike bile bill bind bird bite blew blow blue blur boat body boil bold bolt bomb bond bone book boot bore born boss both bout bowl bulk bull bump bunk burn bury bush busy butt buzz
cafe cage cake calf call calm came camp cane cape card care carp cart case cash cast cave cell cent chap char chat chef chew chin chip chop cite city clad clam clan clap claw clay clip club clue coal coat code coil coin cold colt comb come cone cook cool cope copy cord core cork corn cost cozy crab crew crib crop crow cube cult curb cure curl cute
dale dame damp dare dark darn dart dash data date dawn days daze dead deaf deal dean dear debt deck deed deem deep deer deft deny desk dial dice died diet dime dine ding dirt dish disk dive dock does doll dome done doom door dose dots dove down doze drag draw drew drip drop drum dual duck duct dude duel dues duet dull duly dump dune dusk dust duty
each earn ears ease east easy eats echo edge edit else emit ends epic eras etch even ever evil exam exit
face fact fade fail fair fake fall fame fare farm fast fate fear feat feed feel feet fell felt fern fest feud file fill film find fine fire firm fish fist fits five flag flat flaw flea fled flee flex flip flow foam foil fold folk fond font food fool foot ford fore fork form fort foul four free frog from fuel full fund funk furs fuse fuss
gale game gap gasp gate gave gaze gear gems gene gent germ gift gild gill girl give glad glam glow glue goal goat goes gold golf gone good gore gown grab gram gray grid grim grin grit grow grub gulf gull gulp gums guns guru gust guts
hail hair half hall halo halt hand hang hard harm harp harsh hash haste hate hats haul have hawk haze head heal heap hear heat heel held hell helm help herb herd here hero hers hide high hike hill hint hips hire hiss hits hive hoard hoes hogs hold hole holy home hone hood hoof hook hope horn hose host hour howl huge hull hunt hurt hush husk huts hymn
icon idea idle idol inch info inks inns iron isle item ivory
jade jail jazz jeans jerk jest jets jobs join joke jolt jump junk jury just jute
keen keep kegs kept keys kick kids kiln kind king kiss kite kits knee knew knit knot know
labs lace lack lady laid lain lake lamb lame lamp land lane laps lard lark lash last late lava lawn laws lazy lead leaf leak lean leap left legs lend lens lent less lets liar lick lids lied lies life lift like limb lime line link lion lips list live load loaf loan lock loft logs loin lone long look loom loop loot lord lore lose loss lost lots loud love lows luck lull lump lung lure lurk lush lust lute lynx lyre
mace made maid mail main maze meal mean meat meek meet meld melt memo mend menu mere mesh mess meta mice mild mile milk mill mime mind mine mini mint mist mite mitt mix moan moat mock mode mold mole molt monk mono mood moon moor mope more morn moss most moth move mows much muff mugs mule mull muse mush musk must mute mutt myth
nail name nape narc nark navy near neat neck need neon nerd nest nets news next nice nick nine node nods none noon norm nose note noun nous nova nude nuke null numb nuts
oaks oath oats obey odds ogre oils oily okay olden omen omit once ones only onto opal open opts oral orbs orca ores ours outs oval oven over owed owes owls owns
pace pack pact pads page paid pail pain pair pale palm pals pane pang pant papa pare park part pass past path pats pave pawn peak pear peas peck peel peer pegs pelt pens pent perk perm pest pets pick pics pied pies pigs pile pill pine ping pink pins pipe pits pity plan play plea plot plow ploy plug plum plus pods poem poet poke pole poll polo pond pool poor pope pore pork port pose posh post pots pour pout pray prep prey pride prim prod prom prop pros prow pull pulp pump punk puns pure purr push puts putt
quay quad quid quit quiz
race rack rage raid rail rain rake ramp rams ranch rang rank rant rape rare rash rasp rate rats rave rays read real reap rear reed reef reel refs rein rend rent rest ribs rice rich ride rigs rime rind ring riot ripe rise risk road roam roar robe rock rode role roll roof rook room root rope rose rosy rots rout rove rows ruby rude rugs ruin rule rump runs runt rush rust ruth ruts rye
sack safe saga sage said sail sake sale salt same sand sane sang sank sari sash save sawn says scab scan scar seal seam seat sect seed seek seem seen seep seer self sell semi send sent sera sere sets sewn shad sham shaw shed shin ship shoe shop shot show shred shun shut shy sick side sigh sign silk sill silo silt sims sing sink sins sire site sits size skew skid skin skip slab slam slap sled slid slim sling slip slit slog slot slow slug slum slur slut smug smut snag snap snare snip snow snub snug soak soap soar sobs sock soda sofa soft soil sold sole solid solo some song sons soon soot sore sort soul soup sour sown space span spar spat spot spry spud spun spur stab stag star stay stem step stew stir stop stow stub stud stun stye such suck sued sues suit sulk sums sung sunk sure surf swab swam swap sway swim swum syll symb sync syne
tabs tack tact tael tags tail take tale talk tall tame tank tape tare tarn taro tart task tats taut taxi teak teal team tear teas teem teen tell temp tend tens tent term tern test text than that thaw them then they thin this thud thug thus tick tide tidy tied tier ties tile till tilt time tine ting tint tiny tire tits toad tock toed toen toes toff tofu toft togs toil toke told toll tomb tome tone tong tons took tool toot tope tops tore tori torn torr tort toss tote tour tout town toys tram trap tray tree trek tres trey trig trim trio trip trod tron trot trou true trull trump trunk trust truth tuba tube tubs tuck tuft tugs tule tumble tuna tune turf turn turt tusc tusk tutu twain twas twig twin twirl twist twofer twos tyke type typos tyre tys
ugly ulna umbo undo unit upon urea urge uric used user uses uvea
vail vain vale vamp vane vans vary vase vast veal veer veil vein vend vent verb very vest veto vets vial vibe vice view vine vino visa void vole volt vote vows
wade wage wail wait wake wale walk wall wand wane want ward ware warm warn warp wart wary wash wasp watt wave wavy weak weal wean wear webs weds weed week weep weer weet weft weld well welt wend went wept were wert west wets what when whet whew whey whig whim whip whir whit whiz whoa whom whop wick wide wife wild wile will wilt wily wimp wind wine wing wink wins wipe wire wiry wise wish wisp with wits woes woke wold wolf womb wood woof wool word wore work worm worn wort wove wows wrap wren writ
xray
yard yarn yawl yawn yaws year yell yelp yens yoga yoke yolk yond yore yowl yuan yuck yuga yule yurt
zags zany zaps zeal zero zest zigs zinc zine zing zips zone zoom zoos zori
`;

const RAW5 = `
abide about above abuse actor acute admit adore adorn adult advice advise aerial affair afraid after again agent agree ahead alarm album alert algae alien align alike alive alley allow alloy alone aloud alpha altar alter amber amend ample amuse angel angle angry animal ankle apart apple apply apron arbor arena argue arise armor aroma array arrow ashen aside aspen asset atlas atone audio audit aunt aura avail avert avoid await awake award aware awful awoke axial axiom azure
bacon badge badly bagel baggy baker bales balls balmy banal bandy banjo banks barge barns baron basic basil basin basis batch baths baton batty bawdy bayou
beach beard beast beats beech beefy beeps beers beets begin begun behalf behave behind beige being belch belief bells belly below belt bench bends benefit bent beret berry berth beset besiege beside bestow betel betray better betty bevel bewail beware bewilder beyond bezel
bible bicep biddy bides bidet bigot bilge bills billy binds binge bingo biome biota birch birds birth bison bitch biter bites bitty
black blade blame blank blast blaze bleak bleat bleed bleep
blend bless blew blimp blind blink bliss blitz bloat block
blood bloom blown blues bluff blunt blurt blush board boast
boats bobby bodega bodies boggy bogus boils boldly bolero
bombs bonus bonds bones bongo bonny books booms boons boost
booth boots booze borax bored borer bores boric
cabin cable cabby cacao cache cacti cadet cadge
camel cameo campo canal candy caned caner canes canna canny canoe canon canto cants caped caper capes capot carat carbs cards cared carer cares
caret cargo carny carob carol carom carpi carps carry carta carte carts carve carver carves cased
dance dandy dared dares darns darts dashy dated dater dates datum daunt
ocean ochre octal octet odder oddly odors odour offal offed offer
ocean shore coast pearl coral shell waves tides sails ships storm water
wharf docks ports piers sandy salty misty foggy windy ropes knots gales
table tacky taken taker takes tales talks tally talon talus tamed tamer
share shale shall small smell shone shard shark wader roast
toast boast feast least leash leach teach peach peace place
plate slate state stale stole store pears peers peels peeks
bears seals seams seats sears heals hears heart heath heats
shore storm shell waves water waver coats coals goals goats
stare stark start stars stary stave staves stays stayed
`;

export const WORDS4 = [...new Set(RAW4.split(/\s+/).filter((w) => w.length === 4))].sort();
export const WORDS5 = [...new Set(RAW5.split(/\s+/).filter((w) => w.length === 5))].sort();
export const WORD_SETS = { 4: new Set(WORDS4), 5: new Set(WORDS5) };

export function isWord(word) {
  const set = WORD_SETS[word.length];
  return set !== undefined && set.has(word.toLowerCase());
}
