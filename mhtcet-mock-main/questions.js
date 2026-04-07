const mocks = {
  mock1: {
    physics: [
      {
        id: 1,
        question: "A body is thrown vertically upward with velocity u. The ratio of the time of upward journey to the time of downward journey is:",
        options: ["1:2", "2:1", "1:1", "1:3"],
        answer: 2
      },
      // Add more physics questions here
    ],
    chemistry: [
      // Add chemistry questions here
    ],
    math: [
      // Add math questions here
    ]
  },
  mock2: {
    physics: [
      // Add different questions for mock2
    ],
    chemistry: [
      // Add different questions for mock2
    ],
    math: [
      // Add different questions for mock2
    ]
  }
};

// For backward compatibility, set questions to mock1
const questions = mocks.mock1;
