// Crop doctor: sorts every crop's pest and disease entries (already written and sourced in the crop
// data) into the symptom a farmer sees in the field. Sorting is by the English problem name only; the
// problem text and the action shown to the farmer are the crop's own sourced entries, never new advice.
(function (root) {
  // One problem can show under more than one symptom (e.g. "Mosaic and whitefly").
  const GROUPS = [
    { id: 'holes', match: /caterpillar|armyworm|leaf folder|webber|diamondback|flea beetle|pumpkin beetle|sawfly|leaf miner|ash weevil|citrus butterfly|bud worm|leaf roller/i, not: /bark eating|gall caterpillar/i },
    { id: 'stem', match: /stem borer|shoot borer|shoot fly|shoot and fruit borer|fruit and shoot borer|stem weevil|pseudostem weevil|palm weevil|rhinoceros beetle|bark eating|gall caterpillar|shoot webber/i },
    { id: 'fruit', match: /fruit|pod borer|pod fly|bollworm|head borer|smut|ergot/i },
    { id: 'sucking', match: /aphid|whitefly|thrips|\bmites?\b|jassid|hopper|mealy ?bug|scale|psyllid|mosquito bug|spittle bug|sucking pests|sooty mould/i, not: /fruit-sucking/i },
    { id: 'virus', match: /virus|mosaic|leaf curl|little leaf|phyllody|sterility/i },
    { id: 'spots', match: /spot|blight|blast|rust|anthracnose|scab|blotch/i },
    { id: 'powder', match: /mildew|white rust|woolly aphid/i },
    { id: 'wilt', match: /wilt|root rot|collar rot|stem rot|die-back|damping/i },
    { id: 'roots', match: /nematode|molya|termite|sweet potato weevil|tuber rot|clove rot|rhizome rot|club root/i },
    { id: 'animals', match: /birds|rats|squirrel|parrot/i },
  ];
  const IDS = [...GROUPS.map(g => g.id), 'other'];

  // Symptom groups for one problem name; 'other' when nothing matches.
  function classify(name) {
    const out = GROUPS.filter(g => g.match.test(name) && !(g.not && g.not.test(name))).map(g => g.id);
    return out.length ? out : ['other'];
  }

  // For one crop (English pest list), the symptom groups present with the indexes of their problems.
  // Returns [{ id, items: [index, ...] }] in the fixed GROUPS order.
  function forCrop(pestsEn) {
    const by = {};
    (pestsEn || []).forEach(([name], i) => classify(name).forEach(g => { (by[g] = by[g] || []).push(i); }));
    return IDS.filter(id => by[id]).map(id => ({ id, items: by[id] }));
  }

  root.FFDoctor = { GROUPS, IDS, classify, forCrop };
})(typeof self !== 'undefined' ? self : globalThis);
