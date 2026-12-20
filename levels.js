"use strict";

window.COLORS = {
  amber: { hex:"#f4c46a", glow:"rgba(244,196,106,.5)" },
  rose:  { hex:"#ef7188", glow:"rgba(239,113,136,.5)" },
  cyan:  { hex:"#62d7d7", glow:"rgba(98,215,215,.5)" },
  violet:{ hex:"#a98be8", glow:"rgba(169,139,232,.5)" }
};

window.LEVELS = [
  {
    name:"I · Symmetry Awakening",
    sectors:6, rails:2, axisOffset:0, beatInterval:6000, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:3}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"amber",rail:2,angle:4,beat:1}
    ]
  },
  {
    name:"II · Ember Rosette",
    sectors:8, rails:3, axisOffset:2, shards:[
      {id:"a",charge:"amber",rail:1,angle:1},
      {id:"b",charge:"rose",rail:2,angle:5},
      {id:"c",charge:"cyan",rail:3,angle:6},
      {id:"d",charge:"violet",rail:1,angle:5}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"rose",rail:3,angle:5,beat:1},
      {id:"r3",charge:"violet",rail:2,angle:7,beat:2}
    ]
  },
  {
    name:"III · Axis Ascendant",
    sectors:8, rails:4, axisOffset:3, rotatingAxis:true, sequence:true,
    beatInterval:2200, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:2,angle:1}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:1,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:3,beat:1},
      {id:"r3",charge:"cyan",rail:4,angle:5,beat:2},
      {id:"r4",charge:"violet",rail:3,angle:7,beat:3}
    ]
  },
  {
    name:"IV · Chronograph Overload",
    sectors:8, rails:4, axisOffset:2, axisSecondary:1, adjustmentLimit:14,
    beatInterval:1100, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:3,angle:1},
      {id:"f",charge:"rose",rail:4,angle:5}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:2,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:4,beat:1},
      {id:"r3",charge:"cyan",rail:3,angle:6,beat:2},
      {id:"r4",charge:"violet",rail:4,angle:0,beat:3},
      {id:"r5",charge:"amber",rail:3,angle:5,beat:0}
    ]
  },
  {
    name:"V · Master Chronograph",
    sectors:10, rails:5, axisOffset:3, axisSecondary:2, axisTertiary:-1,
    rapidlyShifting:true, sequence:true, beatInterval:850, shards:[
      {id:"a",charge:"amber",rail:1,angle:0},
      {id:"b",charge:"rose",rail:2,angle:2},
      {id:"c",charge:"cyan",rail:3,angle:4},
      {id:"d",charge:"violet",rail:4,angle:6},
      {id:"e",charge:"amber",rail:5,angle:8},
      {id:"f",charge:"rose",rail:3,angle:1},
      {id:"g",charge:"cyan",rail:1,angle:7},
      {id:"h",charge:"violet",rail:5,angle:3}
    ],
    relays:[
      {id:"r1",charge:"amber",rail:1,angle:2,beat:0},
      {id:"r2",charge:"rose",rail:2,angle:4,beat:1},
      {id:"r3",charge:"cyan",rail:3,angle:6,beat:2},
      {id:"r4",charge:"violet",rail:4,angle:8,beat:3},
      {id:"r5",charge:"amber",rail:5,angle:1,beat:0},
      {id:"r6",charge:"rose",rail:4,angle:3,beat:1}
    ]
  }
];
