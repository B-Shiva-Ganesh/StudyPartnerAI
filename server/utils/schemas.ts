import { Type } from "@google/genai";

// Centralized Gemini responseSchema definitions — one per AI feature.
// Moved out of server.ts so each route file stays focused on request
// handling instead of 40+ lines of inline schema per tool type.

export const analyzeMaterialSchema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    keyConcepts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ['name', 'description']
      }
    },
    inconsistencies: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    missingInfo: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    suggestedTopics: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ['overview', 'keyConcepts', 'inconsistencies', 'missingInfo', 'suggestedTopics']
};

export const flashcardsSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING, description: "A unique short string ID (e.g. fc-1, fc-2)" },
      question: { type: Type.STRING },
      answer: { type: Type.STRING },
      hint: { type: Type.STRING, description: "A quick clue or mnemonic to help recall" }
    },
    required: ['id', 'question', 'answer', 'hint']
  }
};

export const quizSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: { type: Type.STRING },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Must contain exactly 4 options"
      },
      correctAnswerIndex: { type: Type.INTEGER, description: "0-indexed index of the correct option (0 to 3)" },
      explanation: { type: Type.STRING, description: "Comprehensive explanation of correct concept vs pitfalls" },
      steps: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Optional array of logical steps to solve, especially for math, CS, science, or commerce"
      }
    },
    required: ['question', 'options', 'correctAnswerIndex', 'explanation']
  }
};

export const presentationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      bulletPoints: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      layout: {
        type: Type.STRING,
        description: "Must be one of 'intro', 'content', 'comparison', 'conclusion'"
      },
      summary: { type: Type.STRING, description: "A narrative paragraph explaining this slide's concept to a listener" }
    },
    required: ['title', 'bulletPoints', 'layout', 'summary']
  }
};

export const roadmapSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      stage: { type: Type.STRING, description: "Stage title (e.g. Stage 1: Foundations)" },
      title: { type: Type.STRING },
      description: { type: Type.STRING },
      keyConcepts: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      recommendedResources: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    },
    required: ['stage', 'title', 'description', 'keyConcepts', 'recommendedResources']
  }
};

export const notesSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          content: { type: Type.STRING },
        },
        required: ['heading', 'content']
      }
    },
    cheatSheet: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ['title', 'sections', 'cheatSheet']
};

export const comparisonSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    headers: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "First header is always 'Dimension' or 'Attribute', followed by the concept names (e.g. ['Dimension', 'SQL', 'NoSQL'])"
    },
    rows: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          concept: { type: Type.STRING, description: "The attribute/dimension being compared (e.g. Scalability)" },
          values: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Contrast values for each concept matching the header order"
          }
        },
        required: ['concept', 'values']
      }
    }
  },
  required: ['title', 'headers', 'rows']
};

export const formulasSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    formulas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          equation: { type: Type.STRING },
          variables: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of variables explained (e.g. 'm = mass in kg')"
          },
          application: { type: Type.STRING, description: "A neat numerical/logical example calculation" }
        },
        required: ['name', 'equation', 'variables', 'application']
      }
    }
  },
  required: ['title', 'formulas']
};

export const mindmapSchema = {
  type: Type.OBJECT,
  properties: {
    nodes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          label: { type: Type.STRING },
          type: { type: Type.STRING, description: "Must be 'main', 'sub', or 'detail'" }
        },
        required: ['id', 'label', 'type']
      }
    },
    links: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          source: { type: Type.STRING, description: "ID of source node" },
          target: { type: Type.STRING, description: "ID of target node" },
          relationship: { type: Type.STRING, description: "Action/relationship linking them (e.g. 'defines', 'requires', 'implements')" }
        },
        required: ['source', 'target', 'relationship']
      }
    }
  },
  required: ['nodes', 'links']
};

export const summarySchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          heading: { type: Type.STRING },
          content: { type: Type.STRING }
        },
        required: ['heading', 'content']
      }
    },
    cheatSheet: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ['title', 'sections', 'cheatSheet']
};
