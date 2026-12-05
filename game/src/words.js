// words.js — Chainspell v3 word list and letter values.
// A hand-written list of common English words (3-7 letters) used for
// validation, hints and the quest word. No external data is loaded.
'use strict';

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

export const WORDS = [
  'able', 'about', 'above', 'act', 'add', 'age', 'ago', 'air', 'aim', 'allow',
  'almost', 'alone', 'along', 'also', 'always', 'amaze', 'among', 'angel', 'anger',
  'angle', 'angry', 'animal', 'answer', 'ant', 'apple', 'april', 'area', 'argue',
  'arm', 'army', 'around', 'arrive', 'art', 'ash', 'ask', 'asleep', 'atom', 'aunt',
  'autumn', 'avoid', 'awake', 'award', 'away',
  'baby', 'back', 'bad', 'bag', 'bake', 'ball', 'band', 'bank', 'bar', 'bare',
  'bark', 'barn', 'base', 'bath', 'battle', 'beach', 'beam', 'bean', 'bear',
  'beard', 'beast', 'beat', 'beauty', 'bed', 'bee', 'beef', 'beer', 'before',
  'beg', 'begin', 'behind', 'bell', 'belong', 'below', 'belt', 'bench', 'bend',
  'benefit', 'berry', 'beside', 'best', 'bet', 'better', 'beyond', 'big', 'bill',
  'bird', 'birth', 'bit', 'bite', 'black', 'blade', 'blame', 'blank', 'blast',
  'blend', 'bless', 'blind', 'block', 'blood', 'blow', 'blue', 'board', 'boat',
  'body', 'boil', 'bold', 'bolt', 'bond', 'bone', 'book', 'boost', 'boot',
  'border', 'born', 'boss', 'both', 'bottle', 'bottom', 'bought', 'bound', 'bowl',
  'box', 'boy', 'brain', 'branch', 'brave', 'bread', 'break', 'breath', 'breeze',
  'brick', 'bridge', 'brief', 'bright', 'bring', 'broad', 'broke', 'bronze',
  'brook', 'broom', 'brother', 'brown', 'brush', 'bubble', 'bucket', 'budget',
  'build', 'bulb', 'bulk', 'bullet', 'bunch', 'burn', 'burst', 'bury', 'bus',
  'bush', 'busy', 'but', 'butter', 'button', 'buy', 'buzz',
  'cabin', 'cable', 'cage', 'cake', 'call', 'calm', 'camera', 'camp', 'can',
  'canal', 'candle', 'candy', 'cap', 'capital', 'captain', 'car', 'card', 'care',
  'career', 'careful', 'carpet', 'carry', 'cart', 'case', 'cash', 'cast', 'castle',
  'cat', 'catch', 'cattle', 'cause', 'cave', 'cease', 'ceiling', 'celebrate',
  'cell', 'cent', 'center', 'century', 'certain', 'chain', 'chair', 'chalk',
  'chance', 'change', 'channel', 'chaos', 'chapter', 'charge', 'charity', 'charm',
  'chart', 'chase', 'cheap', 'check', 'cheese', 'chef', 'chemical', 'chest',
  'chicken', 'chief', 'child', 'chill', 'chip', 'choice', 'choose', 'chop',
  'church', 'circle', 'citizen', 'city', 'civil', 'claim', 'class', 'claw', 'clay',
  'clean', 'clear', 'clerk', 'clever', 'click', 'client', 'cliff', 'climb',
  'clinic', 'clock', 'close', 'cloth', 'cloud', 'club', 'coach', 'coast', 'coat',
  'code', 'coffee', 'coin', 'cold', 'collect', 'college', 'color', 'column',
  'combine', 'come', 'comfort', 'comic', 'common', 'company', 'compare',
  'compete', 'complete', 'complex', 'compose', 'computer', 'concert',
  'condition', 'conduct', 'connect', 'consider', 'consist', 'constant',
  'contact', 'contain', 'content', 'contest', 'control', 'cook', 'cool', 'cope',
  'copy', 'core', 'corn', 'corner', 'correct', 'cost', 'cotton', 'couch', 'cough',
  'could', 'count', 'country', 'county', 'couple', 'course', 'court', 'cousin',
  'cover', 'crack', 'craft', 'crash', 'crazy', 'cream', 'create', 'credit',
  'creek', 'crew', 'crime', 'crisis', 'crisp', 'critic', 'crop', 'cross', 'crowd',
  'crown', 'crucial', 'cruel', 'cruise', 'crush', 'cry', 'crystal', 'culture',
  'cup', 'cure', 'curious', 'current', 'curtain', 'curve', 'custom', 'cut', 'cycle',
  'daily', 'dairy', 'damage', 'dance', 'danger', 'dare', 'dark', 'data', 'date',
  'daughter', 'dawn', 'day', 'dead', 'deal', 'dear', 'death', 'debate', 'debt',
  'decade', 'decide', 'declare', 'deep', 'deer', 'defeat', 'defend', 'define',
  'degree', 'delay', 'deliver', 'demand', 'demo', 'dense', 'deny', 'depend',
  'deposit', 'depth', 'deputy', 'derive', 'describe', 'desert', 'design', 'desk',
  'despite', 'detail', 'detect', 'develop', 'device', 'devote', 'diagram', 'dial',
  'diamond', 'diary', 'dice', 'die', 'diet', 'differ', 'dig', 'digital', 'dinner',
  'direct', 'dirt', 'dirty', 'disagree', 'discover', 'discuss', 'disease', 'dish',
  'dismiss', 'display', 'distance', 'distinct', 'dive', 'divide', 'doctor',
  'document', 'dog', 'doll', 'dollar', 'domain', 'door', 'dose', 'dot', 'double',
  'doubt', 'dove', 'down', 'dozen', 'draft', 'drag', 'dragon', 'drama', 'draw',
  'dream', 'dress', 'drift', 'drill', 'drink', 'drive', 'drop', 'drum', 'dry',
  'duck', 'due', 'dull', 'dump', 'dust', 'duty',
  'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'ease', 'east',
  'easy', 'eat', 'echo', 'edge', 'edit', 'educate', 'effort', 'egg', 'eight',
  'either', 'elbow', 'elder', 'elect', 'elegant', 'element', 'elephant', 'elite',
  'else', 'email', 'emerge', 'emotion', 'employ', 'empty', 'enable', 'end',
  'enemy', 'energy', 'engage', 'engine', 'enjoy', 'enough', 'ensure', 'enter',
  'entire', 'entry', 'envelope', 'episode', 'equal', 'equip', 'era', 'erase',
  'error', 'escape', 'essay', 'essential', 'estate', 'estimate', 'ethics', 'even',
  'event', 'ever', 'every', 'evidence', 'evil', 'exact', 'exam', 'example',
  'exceed', 'except', 'exchange', 'excite', 'excuse', 'exercise', 'exist',
  'exit', 'expand', 'expect', 'expense', 'expert', 'explain', 'explore',
  'export', 'expose', 'express', 'extend', 'extra', 'eye',
  'face', 'fact', 'factor', 'fail', 'fair', 'faith', 'fall', 'false', 'fame',
  'family', 'famous', 'fan', 'fancy', 'far', 'farm', 'fashion', 'fast', 'fat',
  'fate', 'father', 'fault', 'favor', 'fear', 'feather', 'feature', 'february',
  'fee', 'feed', 'feel', 'fellow', 'female', 'fence', 'few', 'fiction', 'field',
  'fierce', 'fight', 'figure', 'file', 'fill', 'film', 'final', 'finance',
  'find', 'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish', 'fit',
  'fix', 'flag', 'flame', 'flash', 'flat', 'flavor', 'flee', 'fleet', 'flesh',
  'flight', 'float', 'flood', 'floor', 'flour', 'flow', 'flower', 'fluent',
  'fly', 'focus', 'fog', 'fold', 'folk', 'follow', 'fond', 'food', 'fool',
  'foot', 'for', 'force', 'forest', 'forget', 'fork', 'form', 'formal', 'former',
  'fortune', 'forward', 'found', 'four', 'fox', 'frame', 'free', 'freeze', 'frequent',
  'fresh', 'friend', 'frog', 'from', 'front', 'frost', 'fruit', 'fuel', 'full',
  'fun', 'fund', 'funny', 'future',
  'gain', 'galaxy', 'gallery', 'game', 'gap', 'garden', 'gas', 'gate', 'gather',
  'gear', 'gem', 'gender', 'gene', 'general', 'gentle', 'genius', 'gift', 'girl',
  'give', 'glad', 'glass', 'gleam', 'globe', 'glory', 'glove', 'glow', 'go',
  'goal', 'goat', 'god', 'gold', 'golf', 'good', 'gown', 'grab', 'grace',
  'grade', 'grain', 'grand', 'grape', 'grass', 'grate', 'great', 'green',
  'greet', 'grey', 'grid', 'grief', 'grin', 'grip', 'ground', 'group', 'grow',
  'guard', 'guess', 'guest', 'guide', 'guitar', 'gum', 'gun', 'gut',
  'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard',
  'harm', 'harp', 'harvest', 'hat', 'hate', 'have', 'hawk', 'hay', 'head',
  'heal', 'health', 'hear', 'heart', 'heat', 'heavy', 'hedge', 'heel', 'height',
  'hello', 'help', 'hen', 'her', 'here', 'hero', 'hidden', 'high', 'hill',
  'hint', 'hip', 'hire', 'history', 'hit', 'hobby', 'hold', 'hole', 'holiday',
  'hollow', 'holy', 'home', 'honest', 'honor', 'hook', 'hope', 'horn', 'horse',
  'hospital', 'host', 'hot', 'hotel', 'hour', 'house', 'how', 'huge', 'human',
  'humor', 'hunt', 'hurry', 'hurt', 'hut',
  'ice', 'icon', 'idea', 'ideal', 'identify', 'idle', 'if', 'ignore', 'ill',
  'image', 'imagine', 'impact', 'improve', 'in', 'inch', 'include', 'income',
  'indeed', 'index', 'indoor', 'infant', 'info', 'injury', 'ink', 'inner',
  'input', 'insect', 'inside', 'insight', 'inspire', 'install', 'instead',
  'instrument', 'insult', 'intend', 'interest', 'into', 'invent', 'invest',
  'invite', 'iron', 'island', 'issue', 'it', 'item', 'its',
  'jacket', 'jail', 'jam', 'jar', 'jaw', 'jazz', 'jeans', 'jet', 'jewel',
  'job', 'join', 'joke', 'journey', 'joy', 'judge', 'juice', 'july', 'jump',
  'june', 'jungle', 'junior', 'just',
  'keen', 'keep', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss',
  'kitchen', 'kite', 'knee', 'knife', 'knock', 'know',
  'lab', 'label', 'labor', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land',
  'lane', 'language', 'lap', 'large', 'laser', 'last', 'late', 'laugh', 'law',
  'lawn', 'layer', 'lazy', 'lead', 'leaf', 'league', 'lean', 'learn', 'least',
  'leather', 'leave', 'lecture', 'left', 'leg', 'legal', 'lemon', 'lend',
  'length', 'lens', 'lesson', 'let', 'letter', 'level', 'liberal', 'library',
  'license', 'lie', 'life', 'lift', 'light', 'like', 'likely', 'limb', 'limit',
  'line', 'link', 'lion', 'lip', 'liquid', 'list', 'listen', 'liter', 'little',
  'live', 'load', 'loan', 'local', 'lock', 'log', 'lonely', 'long', 'look',
  'loose', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'low', 'loyal',
  'luck', 'lunch', 'lung',
  'machine', 'mad', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall',
  'man', 'manage', 'manner', 'manual', 'many', 'map', 'march', 'mark', 'market',
  'marry', 'mask', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may',
  'maybe', 'mayor', 'meal', 'mean', 'measure', 'meat', 'media', 'medical',
  'meet', 'melody', 'melt', 'member', 'memory', 'mental', 'mention', 'menu',
  'mercy', 'mere', 'merit', 'mess', 'message', 'metal', 'method', 'middle',
  'might', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'minor', 'minute',
  'mirror', 'miss', 'mistake', 'mix', 'mode', 'model', 'modern', 'modest',
  'moment', 'money', 'monkey', 'month', 'mood', 'moon', 'moral', 'more',
  'morning', 'most', 'mother', 'motion', 'motor', 'mount', 'mouse', 'mouth',
  'move', 'movie', 'much', 'mud', 'multiple', 'music', 'must', 'mutual', 'my',
  'myself', 'mystery',
  'nail', 'name', 'nap', 'narrow', 'nation', 'native', 'natural', 'nature',
  'near', 'neat', 'necessary', 'neck', 'need', 'needle', 'negative', 'neglect',
  'neighbor', 'neither', 'nerve', 'nest', 'net', 'network', 'neutral', 'never',
  'new', 'news', 'next', 'nice', 'night', 'nine', 'no', 'noble', 'nod', 'noise',
  'none', 'noon', 'nor', 'normal', 'north', 'nose', 'not', 'note', 'nothing',
  'notice', 'notion', 'novel', 'now', 'nuclear', 'number', 'nurse', 'nut',
  'oak', 'oasis', 'obey', 'object', 'observe', 'obtain', 'obvious', 'occasion',
  'ocean', 'odd', 'of', 'off', 'offer', 'office', 'officer', 'often', 'oil',
  'old', 'on', 'once', 'one', 'only', 'onto', 'open', 'opera', 'opinion',
  'oppose', 'option', 'or', 'orange', 'orbit', 'order', 'ordinary', 'organ',
  'origin', 'other', 'ought', 'our', 'out', 'outer', 'output', 'outside',
  'oven', 'over', 'own', 'owner',
  'pace', 'pack', 'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'pan',
  'panel', 'panic', 'paper', 'parade', 'parent', 'park', 'part', 'party', 'pass',
  'past', 'path', 'patient', 'pattern', 'pause', 'pay', 'peace', 'peach',
  'peak', 'pear', 'pen', 'pencil', 'people', 'pepper', 'perfect', 'perform',
  'perhaps', 'period', 'permit', 'person', 'pet', 'phase', 'phone', 'photo',
  'phrase', 'physical', 'piano', 'pick', 'picture', 'piece', 'pig', 'pilot',
  'pin', 'pink', 'pipe', 'pitch', 'pity', 'place', 'plain', 'plan', 'plane',
  'planet', 'plant', 'plate', 'play', 'pleasant', 'please', 'plenty', 'plot',
  'plus', 'pocket', 'poem', 'poet', 'point', 'polar', 'police', 'policy',
  'polite', 'pond', 'pool', 'poor', 'pop', 'popular', 'pork', 'port', 'pose',
  'position', 'positive', 'possess', 'post', 'pot', 'pound', 'pour', 'powder',
  'power', 'praise', 'pray', 'precise', 'predict', 'prefer', 'prepare',
  'present', 'press', 'pressure', 'pretty', 'prevent', 'price', 'pride',
  'priest', 'primary', 'prime', 'print', 'prior', 'prison', 'private', 'prize',
  'probably', 'problem', 'process', 'produce', 'product', 'profile', 'profit',
  'program', 'project', 'promise', 'prompt', 'proof', 'proper', 'propose',
  'protect', 'proud', 'prove', 'provide', 'public', 'pull', 'pulse', 'pump',
  'punch', 'punish', 'pupil', 'purchase', 'pure', 'purple', 'purpose', 'push',
  'put', 'puzzle',
  'quality', 'quarter', 'queen', 'question', 'quick', 'quiet', 'quite', 'quiz',
  'quote',
  'rabbit', 'race', 'radio', 'rail', 'rain', 'raise', 'rally', 'ram', 'range',
  'rank', 'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read',
  'ready', 'real', 'reason', 'rebel', 'recall', 'receive', 'recent', 'recipe',
  'record', 'recover', 'red', 'reduce', 'refer', 'reflect', 'reform', 'refuse',
  'regard', 'region', 'register', 'regret', 'regular', 'reject', 'relate',
  'relax', 'release', 'relevant', 'relief', 'rely', 'remain', 'remark',
  'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat',
  'replace', 'reply', 'report', 'represent', 'request', 'require', 'rescue',
  'research', 'reserve', 'resist', 'resolve', 'respect', 'respond', 'rest',
  'result', 'retain', 'retire', 'return', 'reveal', 'review', 'reward', 'rice',
  'rich', 'ride', 'ridge', 'right', 'ring', 'rise', 'risk', 'river', 'road',
  'roar', 'roast', 'rock', 'rocket', 'role', 'roll', 'roof', 'room', 'root',
  'rope', 'rose', 'rough', 'round', 'route', 'row', 'royal', 'rub', 'rude',
  'rug', 'rule', 'run', 'rural', 'rush',
  'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand',
  'satellite', 'satisfy', 'sauce', 'save', 'say', 'scale', 'scan', 'scare',
  'scene', 'scheme', 'school', 'science', 'scope', 'score', 'scout', 'scrap',
  'screen', 'screw', 'script', 'sea', 'seal', 'search', 'season', 'seat',
  'second', 'secret', 'section', 'secure', 'see', 'seed', 'seek', 'seem',
  'select', 'sell', 'send', 'sense', 'sentence', 'separate', 'series',
  'serious', 'serve', 'session', 'set', 'settle', 'seven', 'several', 'severe',
  'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp',
  'she', 'sheep', 'sheet', 'shelf', 'shell', 'shelter', 'shift', 'shine',
  'ship', 'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short', 'shot',
  'should', 'shoulder', 'shout', 'show', 'shower', 'shut', 'sick', 'side',
  'sight', 'sign', 'signal', 'silent', 'silk', 'silly', 'silver', 'similar',
  'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site',
  'situate', 'six', 'size', 'skate', 'sketch', 'ski', 'skill', 'skin', 'skirt',
  'sky', 'sleep', 'slice', 'slide', 'slight', 'slim', 'slip', 'slope', 'slow',
  'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snow',
  'so', 'soap', 'soccer', 'social', 'sock', 'soft', 'soil', 'solar', 'soldier',
  'solid', 'solve', 'some', 'son', 'song', 'soon', 'sore', 'sort', 'soul',
  'sound', 'soup', 'source', 'south', 'space', 'spare', 'speak', 'special',
  'speech', 'speed', 'spell', 'spend', 'sphere', 'spill', 'spin', 'spirit',
  'split', 'spoke', 'sport', 'spot', 'spread', 'spring', 'square', 'stable',
  'staff', 'stage', 'stain', 'stair', 'stake', 'stand', 'star', 'stare',
  'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam',
  'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting',
  'stir', 'stock', 'stomach', 'stone', 'stop', 'store', 'storm', 'story',
  'stove', 'straight', 'strange', 'stream', 'street', 'stress', 'stretch',
  'strict', 'strike', 'string', 'strip', 'stroke', 'strong', 'struggle',
  'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject',
  'submit', 'subtle', 'suburb', 'succeed', 'such', 'sudden', 'suffer',
  'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply', 'support',
  'suppose', 'sure', 'surface', 'surprise', 'surround', 'survey', 'survive',
  'suspect', 'swear', 'sweat', 'sweep', 'sweet', 'swim', 'swing', 'switch',
  'symbol', 'system',
  'table', 'tackle', 'tail', 'take', 'tale', 'talent', 'talk', 'tall', 'tank',
  'tape', 'target', 'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear',
  'technical', 'tell', 'temper', 'temple', 'tend', 'tennis', 'tent', 'term',
  'terrible', 'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them',
  'theme', 'then', 'theory', 'there', 'these', 'they', 'thick', 'thin',
  'thing', 'think', 'third', 'this', 'those', 'though', 'thought', 'thousand',
  'threat', 'three', 'throat', 'through', 'throw', 'thumb', 'thus', 'ticket',
  'tide', 'tie', 'tight', 'tiger', 'time', 'tin', 'tiny', 'tip', 'tire', 'tired',
  'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'token',
  'told', 'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'too', 'tool',
  'tooth', 'top', 'topic', 'total', 'touch', 'tough', 'tour', 'toward',
  'towel', 'tower', 'town', 'toy', 'trace', 'track', 'trade', 'traffic',
  'trail', 'train', 'transfer', 'trap', 'travel', 'tray', 'treat', 'tree',
  'trend', 'trial', 'tribe', 'trick', 'trip', 'troop', 'trouble', 'truck',
  'true', 'trunk', 'trust', 'truth', 'try', 'tube', 'tune', 'turn', 'twice',
  'twin', 'two', 'type', 'typical',
  'ugly', 'umbrella', 'uncle', 'under', 'undo', 'uniform', 'union', 'unit',
  'unite', 'universe', 'unknown', 'unless', 'until', 'up', 'upon', 'upper',
  'upset', 'urban', 'urge', 'us', 'use', 'used', 'useful', 'usual', 'utility',
  'vacation', 'vain', 'valid', 'valley', 'value', 'van', 'variety', 'various',
  'vary', 'vast', 'vegetable', 'vehicle', 'verb', 'very', 'vessel', 'veteran',
  'via', 'victim', 'victory', 'video', 'view', 'village', 'violin', 'virtual',
  'virus', 'visa', 'vision', 'visit', 'visual', 'vital', 'vivid', 'voice',
  'volume', 'vote',
  'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm',
  'warn', 'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth',
  'weapon', 'wear', 'weather', 'web', 'wedding', 'week', 'weekend', 'weigh',
  'welcome', 'well', 'west', 'wet', 'whale', 'what', 'wheat', 'wheel', 'when',
  'where', 'which', 'while', 'whisper', 'white', 'who', 'whole', 'whom',
  'whose', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window',
  'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'with',
  'within', 'without', 'witness', 'wolf', 'woman', 'wonder', 'wood', 'wool',
  'word', 'work', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'wrist',
  'write', 'wrong',
  'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young',
  'your', 'youth',
  'xenon', 'xray',
  'zero', 'zone', 'zoo',
];

const WORD_SET = new Set(WORDS);

/** True when the word is in the list and at least 3 letters long. */
export function isWord(word) {
  return word.length >= 3 && WORD_SET.has(word.toLowerCase());
}

/** Letter score of one tile (star tiles double it at scoring time). */
export function letterValue(letter) {
  return LETTER_VALUES[letter.toUpperCase()] ?? 1;
}

/**
 * Count how many times each letter appears in a string, as a Map.
 * Used to test whether a word can be spelled from the rack.
 */
export function letterCounts(text) {
  const counts = new Map();
  for (const ch of text.toUpperCase()) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  return counts;
}

/** True when every letter of `word` is covered by the rack's letters. */
export function canSpell(word, rackLetters) {
  const need = letterCounts(word);
  const have = letterCounts(rackLetters.join(''));
  for (const [ch, n] of need) {
    if ((have.get(ch) ?? 0) < n) return false;
  }
  return true;
}

/**
 * All list words that start with `startLetter` and can be spelled from the
 * rack. Longest first, so hints and quest picks feel generous.
 * With a null rack, any word starting with the letter counts (used only
 * for the deal fallback, which then builds a rack around that word).
 */
export function playableWords(startLetter, rackLetters) {
  const start = startLetter ? startLetter.toUpperCase() : null;
  const found = [];
  for (const w of WORDS) {
    if (start && !w.startsWith(start.toLowerCase())) continue;
    if (rackLetters && !canSpell(w, rackLetters)) continue;
    found.push(w);
  }
  found.sort((a, b) => b.length - a.length || a.localeCompare(b));
  return found;
}

/** Pick a quest word: a playable word of at least 4 letters if one exists. */
export function pickQuestWord(startLetter, rackLetters) {
  const options = playableWords(startLetter, rackLetters).filter((w) => w.length >= 4);
  if (options.length === 0) return null;
  return options[Math.floor(Math.random() * Math.min(options.length, 8))];
}
