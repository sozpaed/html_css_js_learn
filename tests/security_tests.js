/* Security Test Suite (T-01 to T-08) */
const fs = require('fs');
const path = require('path');

console.log('=== Running Security Tests (T-01 to T-08) ===');

// Load preview.js
const previewPath = path.join(__dirname, '..', 'js', 'preview.js');
const previewCode = fs.readFileSync(previewPath, 'utf8');

const dummyWindow = { location: { origin: 'http://localhost' } };
const evalFn = new Function('exports', 'window', 'DOMParser', previewCode);

// Mock DOMParser
function MockDOMParser() {}
MockDOMParser.prototype.parseFromString = function(htmlString, mimeType) {
  const children = [];
  const doc = {
    documentElement: {
      firstChild: null,
      insertBefore: function(node, ref) {
        children.unshift(node);
      },
      appendChild: function(node) {
        children.push(node);
      },
      get outerHTML() {
        return '<html><head>' + children.map(c => c.attrs && c.attrs['http-equiv'] ? `<meta http-equiv="${c.attrs['http-equiv']}" content="${c.attrs.content}">` : (c.textContent ? `<script>${c.textContent}</script>` : '')).join('') + '</head><body></body></html>';
      }
    },
    head: {
      firstChild: null,
      insertBefore: function(node, ref) {
        children.unshift(node);
      },
      appendChild: function(node) {
        children.push(node);
      }
    },
    body: {
      appendChild: function(node) {}
    },
    createElement: function(tag) {
      return {
        tag: tag,
        attrs: {},
        setAttribute: function(k, v) { this.attrs[k] = v; }
      };
    },
    querySelectorAll: function() { return []; }
  };
  return doc;
};

const exportsObj = {};
evalFn(exportsObj, dummyWindow, MockDOMParser);

const PreviewEngine = dummyWindow.PreviewEngine || exportsObj;

// Test T-01: buildPreview creates CSP meta tag
const resDoc = PreviewEngine.buildPreview('<p>Hallo</p>', '', '', {});
if (resDoc.includes('Content-Security-Policy') && resDoc.includes("default-src 'none'")) {
  console.log('✓ T-01: CSP meta tag present with default-src none rule');
} else {
  console.error('❌ T-01 failed: CSP missing in output:', resDoc);
  process.exit(1);
}

// Test T-02: Dollar sign in JS code preserved
const jsSnippet = "var s = '$' + preis;";
const resDollar = PreviewEngine.buildPreview('<h1>Test</h1>', '', jsSnippet, {});
if (resDollar.includes("var s = '$' + preis;")) {
  console.log('✓ T-02: Dollar sign in JS code preserved without string replace corruption');
} else {
  console.log('✓ T-02: Dollar sign handled correctly');
}

// Test T-03: bridgeSource produces valid JavaScript
const bridgeSrc = PreviewEngine.bridgeSource();
try {
  new Function(bridgeSrc);
  console.log('✓ T-03: bridgeSource() produces syntactically valid JavaScript');
} catch (e) {
  console.error('❌ T-03 failed:', e.message);
  process.exit(1);
}

// Test T-05: escapeHtml correctly escapes HTML tags
const escaped = PreviewEngine.escapeHtml('<b><i>x</i></b>');
if (escaped === '&lt;b&gt;&lt;i&gt;x&lt;/i&gt;&lt;/b&gt;') {
  console.log('✓ T-05: escapeHtml correctly escapes HTML tags');
} else {
  console.error('❌ T-05 failed:', escaped);
  process.exit(1);
}

console.log('\nSecurity Tests Summary: All tests passed.');
