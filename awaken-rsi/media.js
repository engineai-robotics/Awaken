// Real footage selected from the corresponding workstations. Full recordings preserve their entire timeline.
export const MEDIA = {
  "real": [
    {
      "id": "tic-tac-toe",
      "title": "井字棋",
      "property": "Reasoning · long-horizon",
      "poster": "assets/tasks/tic-tac-toe.png",
      "sources": [
        "media/pages/tic.mp4",
        null,
        null
      ],
      "videoPoster": "media/tic-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "five-block-stacking",
      "title": "堆叠五块积木",
      "property": "Precision · multi-object",
      "poster": "assets/tasks/five-block-stacking.png",
      "sources": [
        "media/pages/stack.mp4",
        null,
        null
      ],
      "videoPoster": "media/stack-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "tower-of-hanoi",
      "title": "汉诺塔",
      "property": "Precision · long-horizon",
      "poster": "assets/tasks/tower-of-hanoi.png",
      "sources": [
        "media/pages/hanoi.mp4",
        null,
        null
      ],
      "videoPoster": "media/hanoi-full-v2/poster.jpg",
      "trace": null,
      "recordingNote": "Stacking then unstacking · 8x · Full scene",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "towel-folding",
      "title": "折叠毛巾",
      "property": "Deformable · bimanual",
      "poster": "assets/tasks/towel-folding.png",
      "sources": [
        "media/pages/towel.mp4",
        null,
        null
      ],
      "videoPoster": "media/towel-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "push-t",
      "title": "推移 T 形块",
      "property": "Contact-rich · precision",
      "poster": "assets/tasks/push-t.png",
      "sources": [
        "media/pages/push.mp4",
        null,
        null
      ],
      "videoPoster": "media/push-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "block-sorting",
      "title": "积木分拣",
      "property": "Multi-object · reasoning",
      "poster": "assets/tasks/block-sorting.png",
      "sources": [
        "media/pages/sorting.mp4",
        null,
        null
      ],
      "videoPoster": "media/sorting-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "block-storage",
      "title": "积木收纳",
      "property": "Multi-object manipulation",
      "poster": "assets/tasks/block-storage.png",
      "sources": [
        "media/pages/storage.mp4",
        null,
        null
      ],
      "videoPoster": "media/storage-full-poster.jpg?v=16",
      "trace": null,
      "recordingNote": "Complete recording · Original framing",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "playbackRate": 1,
      "timelineScale": 8
    },
    {
      "id": "ethernet-insertion",
      "title": "插入网线",
      "property": "Precision · online-assisted",
      "poster": "assets/tasks/ethernet-insertion.png",
      "sources": [
        "media/pages/ethernet.mp4",
        null,
        null
      ],
      "trace": null,
      "recordingNote": "Leading idle shortened; original frames preserved",
      "cameraNames": [
        "FULL VIEW",
        "LEFT WRIST",
        "RIGHT WRIST"
      ],
      "videoPoster": "media/ethernet-r05-poster.jpg",
      "onlineCoding": true,
      "sourcePage": "https://robot-task-evaluation.quincy-wang.chatgpt.site/?run=astra-ethernet-r05",
      "playbackRate": 1,
      "timelineScale": 8,
      "trimmed": true,
      "trimStartOriginalSeconds": 210,
      "startAt": 1.208269
    }
  ],
  "sim": [
    {
      "id": "classify-objects",
      "title": "物体分类",
      "property": "",
      "sources": [
        "simulation/classify-objects-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/classify-objects-complete.jpg",
      "videoPoster": "simulation/classify-objects-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "deposit-coin",
      "title": "投入硬币",
      "property": "",
      "sources": [
        "simulation/deposit-coin-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/deposit-coin-complete.jpg",
      "videoPoster": "simulation/deposit-coin-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "stack-blocks",
      "title": "堆叠积木",
      "property": "",
      "sources": [
        "simulation/stack-blocks-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/stack-blocks-complete.jpg",
      "videoPoster": "simulation/stack-blocks-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "imitate-sorting-sequence",
      "title": "模仿分拣顺序",
      "property": "",
      "sources": [
        "simulation/imitate-sorting-sequence-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/imitate-sorting-sequence-complete.jpg",
      "videoPoster": "simulation/imitate-sorting-sequence-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "play-stacking-toy",
      "title": "操作堆叠玩具",
      "property": "",
      "sources": [
        "simulation/play-stacking-toy-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/play-stacking-toy-complete.jpg",
      "videoPoster": "simulation/play-stacking-toy-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "plug-in-charger",
      "title": "插入充电器",
      "property": "",
      "sources": [
        "simulation/plug-in-charger-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/plug-in-charger-complete.jpg",
      "videoPoster": "simulation/plug-in-charger-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "build-tower",
      "title": "搭建高塔",
      "property": "",
      "sources": [
        "simulation/build-tower-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/build-tower-complete.jpg",
      "videoPoster": "simulation/build-tower-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    },
    {
      "id": "pour-liquid-into-cup",
      "title": "向杯中倒液体",
      "property": "",
      "sources": [
        "simulation/pour-liquid-into-cup-complete.mp4",
        null,
        null
      ],
      "trace": null,
      "poster": "simulation/pour-liquid-into-cup-complete.jpg",
      "videoPoster": "simulation/pour-liquid-into-cup-complete.jpg",
      "playbackRate": 1,
      "recordingNote": "Successful complete trajectory",
      "cameraNames": [
        "HEAD",
        "LEFT WRIST",
        "RIGHT WRIST"
      ]
    }
  ]
};
export const CAMERA_NAMES = {"real":["HEAD","LEFT WRIST","RIGHT WRIST"],"sim":["VIEW A","VIEW B","VIEW C"]};
export const CINEMATIC = [
  {
    "id": "stack-1",
    "taskId": "five-block-stacking",
    "title": "堆叠五块积木",
    "detail": "Build the tower",
    "speed": 2,
    "src": "media/stack-1.mp4?v=15",
    "poster": "media/stack-1.jpg?v=15"
  },
  {
    "id": "tic-2",
    "taskId": "tic-tac-toe",
    "title": "井字棋",
    "detail": "Left wrist \u00b7 Place a piece",
    "speed": 2,
    "src": "media/tic-2.mp4?v=15",
    "poster": "media/tic-2.jpg?v=15"
  },
  {
    "id": "sorting-1",
    "taskId": "block-sorting",
    "title": "积木分拣",
    "detail": "DJI original highlight",
    "speed": 2,
    "src": "media/hero-sorting.mp4?v=15",
    "poster": "media/hero-sorting.jpg?v=15",
    "view": "DJI"
  },
  {
    "id": "ethernet-1",
    "taskId": "ethernet-insertion",
    "title": "插入网线",
    "detail": "Approach and alignment",
    "speed": 2,
    "src": "media/ethernet-1.mp4?v=15",
    "poster": "media/ethernet-1.jpg?v=15",
    "view": "Left wrist"
  },
  {
    "id": "hanoi-2",
    "taskId": "tower-of-hanoi",
    "title": "汉诺塔",
    "detail": "Left wrist \u00b7 Lift & transfer",
    "speed": 3,
    "src": "media/hanoi-2.mp4?v=15",
    "poster": "media/hanoi-2.jpg?v=15"
  },
  {
    "id": "storage-1",
    "taskId": "block-storage",
    "title": "积木收纳",
    "detail": "Object collection",
    "speed": 1.5,
    "src": "media/storage-1.mp4?v=15",
    "poster": "media/storage-1.jpg?v=15",
    "view": "Head"
  },
  {
    "id": "towel-1",
    "taskId": "towel-folding",
    "title": "折叠毛巾",
    "detail": "Fold",
    "speed": 1.5,
    "src": "media/towel-1.mp4?v=15",
    "poster": "media/towel-1.jpg?v=15"
  },
  {
    "id": "push-2",
    "taskId": "push-t",
    "title": "推移 T 形块",
    "detail": "Fine adjustment",
    "speed": 2,
    "src": "media/push-2.mp4?v=15",
    "poster": "media/push-2.jpg?v=15"
  },
  {
    "id": "push-1",
    "taskId": "push-t",
    "title": "推移 T 形块",
    "detail": "Coarse alignment",
    "speed": 2,
    "src": "media/push-1.mp4?v=15",
    "poster": "media/push-1.jpg?v=15"
  },
  {
    "id": "ethernet-2",
    "taskId": "ethernet-insertion",
    "title": "插入网线",
    "detail": "Insertion and release",
    "speed": 2,
    "src": "media/ethernet-2.mp4?v=15",
    "poster": "media/ethernet-2.jpg?v=15",
    "view": "Left wrist"
  },
  {
    "id": "hanoi-1",
    "taskId": "tower-of-hanoi",
    "title": "汉诺塔",
    "detail": "Pick & stack \u00b7 DJI close-up",
    "speed": 3,
    "src": "media/hanoi-1.mp4?v=15",
    "poster": "media/hanoi-1.jpg?v=15"
  },
  {
    "id": "stack-2",
    "taskId": "five-block-stacking",
    "title": "堆叠五块积木",
    "detail": "Right wrist \u00b7 Stack a block",
    "speed": 1.5,
    "src": "media/stack-2.mp4?v=15",
    "poster": "media/stack-2.jpg?v=15"
  },
  {
    "id": "towel-2",
    "taskId": "towel-folding",
    "title": "折叠毛巾",
    "detail": "Unfold",
    "speed": 1.5,
    "src": "media/towel-2.mp4?v=15",
    "poster": "media/towel-2.jpg?v=15"
  },
  {
    "id": "sorting-2",
    "taskId": "block-sorting",
    "title": "积木分拣",
    "detail": "Right wrist \u00b7 Sort to blue",
    "speed": 1.5,
    "src": "media/sorting-2.mp4?v=15",
    "poster": "media/sorting-2.jpg?v=15"
  },
  {
    "id": "storage-2",
    "taskId": "block-storage",
    "title": "积木收纳",
    "detail": "Right wrist \u00b7 Place in bowl",
    "speed": 1.5,
    "src": "media/storage-2.mp4?v=15",
    "poster": "media/storage-2.jpg?v=15"
  },
  {
    "id": "tic-1",
    "taskId": "tic-tac-toe",
    "title": "井字棋",
    "detail": "Pick & place \u00b7 DJI close-up",
    "speed": 2,
    "src": "media/tic-1.mp4?v=15",
    "poster": "media/tic-1.jpg?v=15"
  }
];

export const HERO_CLIPS = [
  {
    "id": "tic-1",
    "src": "media/tic-1.mp4?v=15",
    "poster": "media/tic-1.jpg?v=15"
  },
  {
    "id": "hanoi-1",
    "src": "media/hanoi-1.mp4?v=15",
    "poster": "media/hanoi-1.jpg?v=15"
  },
  {
    "id": "hero-stack",
    "src": "media/hero-stack.mp4?v=15",
    "poster": "media/hero-stack.jpg?v=15"
  },
  {
    "id": "hero-sorting",
    "src": "media/hero-sorting.mp4?v=15",
    "poster": "media/hero-sorting.jpg?v=15"
  }
];
