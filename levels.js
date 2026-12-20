"use strict";

window.COLORS={
  red:{hex:"#ef5268",glow:"rgba(239,82,104,.5)"},
  blue:{hex:"#5797ef",glow:"rgba(87,151,239,.5)"},
  green:{hex:"#55cc82",glow:"rgba(85,204,130,.5)"},
  gold:{hex:"#f4c46a",glow:"rgba(244,196,106,.5)"},
  violet:{hex:"#a98be8",glow:"rgba(169,139,232,.5)"},
  cyan:{hex:"#62d7d7",glow:"rgba(98,215,215,.5)"},
  rose:{hex:"#ef7188",glow:"rgba(239,113,136,.5)"},
  amber:{hex:"#f4c46a",glow:"rgba(244,196,106,.5)"}
};

window.LEVELS=[
  {
    name:"I · Symmetry Awakening",
    theme:{background:"#090d18",accent:"#f4c46a"},
    rails:[
      {id:"rail-1",type:"curved",radius:1,slots:6},
      {id:"rail-2",type:"curved",radius:2,slots:6}
    ],
    nodes:[
      {id:"node-amber",charge:"gold",railId:"rail-1",slot:0},
      {id:"node-rose",charge:"rose",railId:"rail-2",slot:3}
    ],
    relays:[
      {id:"relay-1",charge:"gold",railId:"rail-1",slot:1,beat:0},
      {id:"relay-2",charge:"rose",railId:"rail-2",slot:4,beat:1}
    ],
    axes:[{id:"axis-primary",offset:0,rotating:false}],
    movesLimit:12,
    beat:{interval:6000,count:4}
  },
  {
    name:"II · Ember Rosette",theme:{background:"#090d18",accent:"#ef7188"},
    rails:[1,2,3].map(i=>({id:`rail-${i}`,type:"curved",radius:i,slots:8})),
    nodes:[
      {id:"l2-a",charge:"gold",railId:"rail-1",slot:1},
      {id:"l2-b",charge:"rose",railId:"rail-2",slot:5},
      {id:"l2-c",charge:"cyan",railId:"rail-3",slot:6},
      {id:"l2-d",charge:"violet",railId:"rail-1",slot:5}
    ],
    relays:[{id:"l2-r1",charge:"gold",railId:"rail-1",slot:1,beat:0},{id:"l2-r2",charge:"rose",railId:"rail-3",slot:5,beat:1},{id:"l2-r3",charge:"violet",railId:"rail-2",slot:7,beat:2}],
    axes:[{id:"axis-primary",offset:2,rotating:false}],movesLimit:18,beat:{interval:1400,count:4}
  }
];
