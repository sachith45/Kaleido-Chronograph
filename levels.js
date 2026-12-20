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
  },
  {
    name:"III · Axis Ascendant",theme:{background:"#09101f",accent:"#5797ef"},
    rails:[1,2,3,4].map(i=>({id:`rail-${i}`,type:"curved",radius:i,slots:8})),
    nodes:[{id:"l3-a",charge:"gold",railId:"rail-1",slot:0},{id:"l3-b",charge:"rose",railId:"rail-2",slot:2},{id:"l3-c",charge:"cyan",railId:"rail-3",slot:4},{id:"l3-d",charge:"violet",railId:"rail-4",slot:6},{id:"l3-e",charge:"gold",railId:"rail-2",slot:1}],
    relays:[{id:"l3-r1",charge:"gold",railId:"rail-1",slot:1,beat:0},{id:"l3-r2",charge:"rose",railId:"rail-2",slot:3,beat:1},{id:"l3-r3",charge:"cyan",railId:"rail-4",slot:5,beat:2},{id:"l3-r4",charge:"violet",railId:"rail-3",slot:7,beat:3}],
    axes:[{id:"axis-primary",offset:3,rotating:true}],sequence:true,movesLimit:20,beat:{interval:2200,count:4}
  },
  {
    name:"IV · Chronograph Overload",theme:{background:"#12090f",accent:"#ef5268"},
    rails:[1,2,3,4].map(i=>({id:`rail-${i}`,type:"curved",radius:i,slots:8})),
    nodes:[{id:"l4-a",charge:"gold",railId:"rail-1",slot:0},{id:"l4-b",charge:"rose",railId:"rail-2",slot:2},{id:"l4-c",charge:"cyan",railId:"rail-3",slot:4},{id:"l4-d",charge:"violet",railId:"rail-4",slot:6},{id:"l4-e",charge:"gold",railId:"rail-3",slot:1},{id:"l4-f",charge:"rose",railId:"rail-4",slot:5}],
    relays:[{id:"l4-r1",charge:"gold",railId:"rail-1",slot:2,beat:0},{id:"l4-r2",charge:"rose",railId:"rail-2",slot:4,beat:1},{id:"l4-r3",charge:"cyan",railId:"rail-3",slot:6,beat:2},{id:"l4-r4",charge:"violet",railId:"rail-4",slot:0,beat:3},{id:"l4-r5",charge:"gold",railId:"rail-3",slot:5,beat:0}],
    axes:[{id:"axis-primary",offset:2,rotating:false},{id:"axis-secondary",offset:1,rotating:false}],sequence:true,movesLimit:14,beat:{interval:1100,count:4}
  },
  {
    name:"V · Master Chronograph",theme:{background:"#090814",accent:"#fff1a6"},
    rails:[1,2,3,4,5].map(i=>({id:`rail-${i}`,type:"curved",radius:i,slots:10})),
    nodes:[{id:"l5-a",charge:"gold",railId:"rail-1",slot:0},{id:"l5-b",charge:"rose",railId:"rail-2",slot:2},{id:"l5-c",charge:"cyan",railId:"rail-3",slot:4},{id:"l5-d",charge:"violet",railId:"rail-4",slot:6},{id:"l5-e",charge:"gold",railId:"rail-5",slot:8},{id:"l5-f",charge:"rose",railId:"rail-3",slot:1},{id:"l5-g",charge:"cyan",railId:"rail-1",slot:7},{id:"l5-h",charge:"violet",railId:"rail-5",slot:3}],
    relays:[{id:"l5-r1",charge:"gold",railId:"rail-1",slot:2,beat:0},{id:"l5-r2",charge:"rose",railId:"rail-2",slot:4,beat:1},{id:"l5-r3",charge:"cyan",railId:"rail-3",slot:6,beat:2},{id:"l5-r4",charge:"violet",railId:"rail-4",slot:8,beat:3},{id:"l5-r5",charge:"gold",railId:"rail-5",slot:1,beat:0},{id:"l5-r6",charge:"rose",railId:"rail-4",slot:3,beat:1}],
    axes:[{id:"axis-primary",offset:3,rotating:true},{id:"axis-secondary",offset:2,rotating:true},{id:"axis-tertiary",offset:-1,rotating:true}],sequence:true,movesLimit:24,beat:{interval:850,count:4}
  }
];
