// --- SECTION 1: DIY TEST HARNESS [cite: 543-586] ---
let __t = {
  suiteStack: [],
  total: 0,
  passed: 0,
  failed: 0,
};

function tdescribe(name, fn) {
  __t.suiteStack.push(name);
  try { fn(); } finally { __t.suiteStack.pop(); }
}

function it(name, fn) {
  const suite = __t.suiteStack.join(" > ");
  const fullName = suite ? `${suite} > ${name}` : name;
  __t.total++;
  try {
    fn();
    __t.passed++;
    console.log(`✅ PASS: ${fullName}`);
  } catch (err) {
    __t.failed++;
    console.error(`❌ FAIL: ${fullName}\n   ${err.message}`);
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`Expected ${expected} but got ${actual}`);
      }
    },
    toEqual(expected) {
      const a = JSON.stringify(actual);
      const e = JSON.stringify(expected);
      if (a !== e) {
        throw new Error(`Expected ${e} but got ${a}`);
      }
    }
  };
}

function testSummary() {
  console.log(`\n📊 Tests: ${__t.total} | Passed: ${__t.passed} | Failed: ${__t.failed}\n`);
}

// --- SECTION 2: INSTANCE TESTS [cite: 282, 334, 703] ---
function runTests() {
  
  // TEST 1: Instance Initialization [cite: 282, 592]
  // Verifies that a new Brush starts with the correct "Initial State"
  tdescribe("Brush Instance: Initialization", () => {
    it("starts with default properties", () => {
      const testBrush = new Brush();
      expect(testBrush.color).toBe('Black');
      expect(testBrush.size).toBe(5);
      expect(testBrush.shape).toBe('circle');
    });
  });

  // TEST 2: Instance Method Logic [cite: 251, 283]
  // Verifies that the update() method correctly changes the instance data
  tdescribe("Brush Instance: update() method", () => {
    it("correctly changes color and shape", () => {
      const testBrush = new Brush();
      testBrush.update('Red', 'square');
      expect(testBrush.color).toBe('Red');
      expect(testBrush.shape).toBe('square');
    });
  });

  // TEST 3: Business Rule (Protected Area) [cite: 334, 716]
  // Verifies the "Paint Allowed" rule based on the UI height in CONFIG
  tdescribe("Toolbar/Brush: Protected Area Rule", () => {
    // PDF Rule: boundary is baseH + radius [cite: 317]
    it("blocks painting inside the UI height", () => {
      const uiHeight = CONFIG.uiHeight; // 115
      const brushSize = 20; // radius is 10
      // Boundary is 115 + 10 = 125. 120 should be blocked.
      const mouseAtY = 120;
      
      const allowed = isPaintAllowed(mouseAtY, uiHeight, brushSize);
      expect(allowed).toBe(false);
    });
  });
}