/*---------------------------------------------------------------------------------------------
 *  Mermaid Fullscreen for VS Code
 *  - Two-finger scroll / wheel: pan
 *  - Pinch (ctrlKey): zoom
 *  - Drag: pan
 *  - Double-click: reset zoom
 *--------------------------------------------------------------------------------------------*/
(function () {
	'use strict';

	// ─── Backdrop ────────────────────────────────────────────────────────────────
	var bd = document.createElement('div');
	bd.style.cssText = 'display:none;position:fixed;inset:0;z-index:999998;background:rgba(0,0,0,0.92);';
	document.body.appendChild(bd);

	// ─── Top bar: reset + close buttons ───────────────────────────────────
	var topBar = document.createElement('div');
	topBar.id = 'mermaid-fs-topbar';
	topBar.style.cssText = 'display:none;position:fixed;top:12px;right:12px;z-index:1000000;gap:8px;align-items:center;';

	var resetBtn = document.createElement('button');
	resetBtn.textContent = '\u21BA'; // ↺ reset symbol
	resetBtn.title = 'Reset zoom';
	resetBtn.style.cssText = 'width:36px;height:36px;border:none;border-radius:6px;background:rgba(0,0,0,0.4);color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s;';
	resetBtn.onmouseenter = function () { resetBtn.style.background = 'rgba(255,255,255,0.2)'; };
	resetBtn.onmouseleave = function () { resetBtn.style.background = 'rgba(0,0,0,0.4)'; };
	resetBtn.addEventListener('click', function () {
		if (!zoomState) return;
		zoomState.scale = 1;
		zoomState.dx = 0;
		zoomState.dy = 0;
		zoomState.el.style.transform = '';
		zoomState.el.style.transformOrigin = '';
	});

	var closeBtn = document.createElement('button');
	closeBtn.textContent = '\u00D7';
	closeBtn.title = 'Close (Esc)';
	closeBtn.style.cssText = 'width:36px;height:36px;border:none;border-radius:6px;background:rgba(0,0,0,0.4);color:#fff;font-size:24px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-family:sans-serif;line-height:1;transition:background .15s;';
	closeBtn.onmouseenter = function () { closeBtn.style.background = 'rgba(255,255,255,0.2)'; };
	closeBtn.onmouseleave = function () { closeBtn.style.background = 'rgba(0,0,0,0.4)'; };

	topBar.appendChild(resetBtn);
	topBar.appendChild(closeBtn);
	document.body.appendChild(topBar);

	function clean() {
		var el = document.getElementById('mermaid-fs');
		if (el) el.remove();
		bd.style.display = 'none';
		topBar.style.display = 'none';
		document.body.style.overflow = '';
		if (_fsWatcher) { clearInterval(_fsWatcher); _fsWatcher = null; }
	}

	closeBtn.addEventListener('click', clean);
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && bd.style.display !== 'none') clean();
	});
	bd.addEventListener('click', clean);

	// ─── Zoom state ──────────────────────────────────────────────────────────────
	var zoomState = null;
	var _fsWatcher = null;

	function getSvgOuter(wrapper) {
		var svg = wrapper && wrapper.querySelector('svg');
		return svg ? svg.outerHTML : '';
	}

	function applyZoom() {
		if (!zoomState) return;
		zoomState.el.style.transform = 'translate(' + zoomState.dx + 'px,' + zoomState.dy + 'px) scale(' + zoomState.scale + ')';
		zoomState.el.style.transformOrigin = '0 0';
	}

	function zoomAround(e, oldScale) {
		// Measure mouse relative to the PARENT of zoomEl (the .mermaid-content div)
		// which is NOT transformed, so its bounding rect is always correct
		var parent = zoomState.el.parentNode;
		var rect = parent.getBoundingClientRect();
		var mx = e.clientX - rect.left;
		var my = e.clientY - rect.top;
		var factor = 0.015;
		var newScale = Math.max(0.2, Math.min(10, oldScale * (1 - e.deltaY * factor)));
		// Keep the point under mouse fixed during zoom
		zoomState.dx = mx - (mx - zoomState.dx) * (newScale / oldScale);
		zoomState.dy = my - (my - zoomState.dy) * (newScale / oldScale);
		zoomState.scale = newScale;
		applyZoom();
	}

	// ─── Open fullscreen ─────────────────────────────────────────────────────────
	function openFS(wrapper) {
		clean();

		var clone = wrapper.cloneNode(true);
		clone.id = 'mermaid-fs';

		clone.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:999999;overflow:hidden;margin:0;border:none;border-radius:0;padding:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;';

		var ctrls = clone.querySelector('.mermaid-zoom-controls');
		if (ctrls) ctrls.style.display = 'none';
		var resize = clone.querySelector('.mermaid-resize-handle');
		if (resize) resize.style.display = 'none';

		var content = clone.querySelector('.mermaid-content');
		var svg = clone.querySelector('svg');
		if (content && svg) {
			content.removeAttribute('style');
			content.style.cssText = 'cursor:grab;width:100vw;overflow:visible;position:relative;';

			// Insert a zoom layer between content and svg
			// content (untransformed, for mouse reference) → zoomLayer (transformed) → svg
			var zoomLayer = document.createElement('div');
			zoomLayer.style.cssText = 'transform-origin:0 0;';
			svg.removeAttribute('width');
			svg.removeAttribute('height');
			svg.style.cssText = 'display:block;width:100%;height:auto;';

			// Move svg into zoomLayer, zoomLayer into content
			content.appendChild(zoomLayer);
			zoomLayer.appendChild(svg);

			// Use zoomLayer as the transform element
			var zoomEl = zoomLayer;
		}

		bd.style.display = 'block';
		topBar.style.display = 'flex';
		document.body.style.overflow = 'hidden';
		document.body.appendChild(clone);
		closeBtn.focus();

		// ─── Zoom/pan state ──────────────────────────────────────────────────────
		zoomState = { scale: 1, dx: 0, dy: 0, el: zoomEl };

		var isDragging = false, dragStartX, dragStartY, startDx, startDy;

		// ─── Wheel handler ─────────────────────────────────────────────────────
		clone.addEventListener('wheel', function (e) {
			e.preventDefault();
			e.stopPropagation();
			var oldScale = zoomState.scale;

			// Pinch (ctrlKey) → zoom
			if (e.ctrlKey) { zoomAround(e, oldScale); return; }

			// Scroll / two-finger swipe → pan (screen-space speed)
			zoomState.dx -= e.deltaX;
			zoomState.dy -= e.deltaY;
			applyZoom();
		}, { passive: false });

		// ─── Drag to pan ───────────────────────────────────────────────────────
		clone.addEventListener('mousedown', function (e) {
			if (e.button !== 0) return;
			isDragging = true;
			dragStartX = e.clientX;
			dragStartY = e.clientY;
			startDx = zoomState.dx;
			startDy = zoomState.dy;
			zoomEl.style.cursor = 'grabbing';
		});
		document.addEventListener('mousemove', function (e) {
			if (!isDragging) return;
			zoomState.dx = startDx + (e.clientX - dragStartX) / zoomState.scale;
			zoomState.dy = startDy + (e.clientY - dragStartY) / zoomState.scale;
			applyZoom();
		});
		document.addEventListener('mouseup', function () {
			if (isDragging) {
				isDragging = false;
				zoomEl.style.cursor = 'grab';
			}
		});

		// ─── Double-click to close ────────────────────────────────────────────
		clone.addEventListener('dblclick', function () {
			clean();
		});

		// ─── Auto-reload on diagram change ────────────────────────────────────
		var origWrapper = wrapper;
		var origIndex = Array.prototype.indexOf.call(document.querySelectorAll('.mermaid-wrapper'), wrapper);
		var origSvgHash = getSvgOuter(wrapper);

		clearInterval(_fsWatcher);
		_fsWatcher = setInterval(function () {
			var currentClone = document.getElementById('mermaid-fs');
			if (!currentClone) {
				clearInterval(_fsWatcher);
				_fsWatcher = null;
				return;
			}

			var currentHash = getSvgOuter(origWrapper);
			var isStale = !document.body.contains(origWrapper) || currentHash !== origSvgHash;
			if (!isStale) return;

			// Diagram changed — find the replacement wrapper
			var newWrapper;
			if (document.body.contains(origWrapper)) {
				// Same DOM element, content updated
				newWrapper = origWrapper;
			} else {
				// Element was replaced — locate by original index
				var wrappers = document.querySelectorAll('.mermaid-wrapper');
				newWrapper = wrappers[origIndex] || wrappers[0];
			}

			if (!newWrapper) return;

			var newSvg = newWrapper.querySelector('svg');
			if (!newSvg || !zoomState || !zoomState.el) return;

			var oldSvg = zoomState.el.querySelector('svg');
			if (oldSvg) {
				oldSvg.parentNode.replaceChild(newSvg.cloneNode(true), oldSvg);
			}

			// Update references for next poll
			origWrapper = newWrapper;
			origSvgHash = getSvgOuter(newWrapper);
			origIndex = Array.prototype.indexOf.call(document.querySelectorAll('.mermaid-wrapper'), newWrapper);
		}, 800);
	}

	// ─── Add fullscreen button ──────────────────────────────────────────────────
	function addBtn(controls) {
		if (controls.querySelector('.mermaid-fs-btn')) return;
		var btn = document.createElement('button');
		btn.className = 'mermaid-fs-btn';
		btn.textContent = '\u26F6';
		btn.title = 'Fullscreen';
		btn.style.cssText = 'display:flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:none;border-radius:4px;background:transparent;color:var(--vscode-icon-foreground,#ccc);cursor:pointer;font:13px sans-serif;line-height:1;';
		btn.onmouseenter = function () { btn.style.background = 'var(--vscode-toolbar-hoverBackground,rgba(128,128,128,0.3))'; };
		btn.onmouseleave = function () { btn.style.background = 'transparent'; };
		btn.addEventListener('click', function (e) {
			e.preventDefault();
			e.stopPropagation();
			var w = controls.closest('.mermaid-wrapper');
			if (w) openFS(w);
		});
		controls.appendChild(btn);

		// Double-click on wrapper also opens fullscreen
		var wrapper = controls.closest('.mermaid-wrapper');
		if (wrapper && !wrapper.dataset.fsDblclick) {
			wrapper.dataset.fsDblclick = '1';
			wrapper.addEventListener('dblclick', function (e) {
				// Ignore if clicking on controls (would be confusing)
				if (e.target.closest('.mermaid-zoom-controls')) return;
				e.preventDefault();
				openFS(wrapper);
			});
		}
	}

	function scan() {
		var list = document.querySelectorAll('.mermaid-zoom-controls');
		for (var i = 0; i < list.length; i++) addBtn(list[i]);
	}

	setTimeout(scan, 500);
	setInterval(scan, 2000);
	window.addEventListener('vscode.markdown.updateContent', function () { setTimeout(scan, 500); });
	new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
})();
