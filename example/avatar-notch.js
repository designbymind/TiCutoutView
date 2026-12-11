const CutoutView = require('ti.cutoutview');

const window = Ti.UI.createWindow({
	backgroundColor: '#EEE9F7',
	title: 'Avatar notches'
});

const corners = [
	{ placement: CutoutView.PLACEMENT_TOP_LEFT, label: 'Top left', vertical: 'top', horizontal: 'left', top: 80 },
	{ placement: CutoutView.PLACEMENT_TOP_RIGHT, label: 'Top right', vertical: 'top', horizontal: 'right', top: 80 },
	{ placement: CutoutView.PLACEMENT_BOTTOM_LEFT, label: 'Bottom left', vertical: 'bottom', horizontal: 'left', top: 244 },
	{ placement: CutoutView.PLACEMENT_BOTTOM_RIGHT, label: 'Bottom right', vertical: 'bottom', horizontal: 'right', top: 244 }
];

const panels = corners.map(({ placement, label, vertical, horizontal, top }) => {
	const tile = Ti.UI.createView({ top, [horizontal]: '4%', width: '44%', height: 144 });
	const panel = CutoutView.createView({
		top: 0,
		left: 0,
		width: Ti.UI.FILL,
		height: Ti.UI.FILL,
		cutoutPlacement: placement,
		avatarNotch: true,
		cutoutRadius: 25,
		cutoutGap: 6,
		cutoutSmoothing: 6,
		cornerRadius: 14,
		fillColor: '#FFFFFF',
		borderColor: '#D8C9E8',
		borderWidth: 1
	});
	panel.add(Ti.UI.createLabel({
		text: label,
		color: '#332344',
		[vertical === 'top' ? 'bottom' : 'top']: 24,
		font: { fontSize: 16, fontWeight: 'bold' }
	}));

	const avatar = Ti.UI.createView({
		[vertical]: 0,
		[horizontal]: 0,
		width: 50,
		height: 50,
		borderRadius: 25,
		backgroundColor: '#6F4C8B'
	});
	avatar.add(Ti.UI.createLabel({ text: 'JM', color: '#FFFFFF', touchEnabled: false }));
	avatar.addEventListener('click', () => Ti.API.info(`[TiCutoutView] ${label} avatar tapped`));

	// Put the avatar behind the panel so the example also exercises touch-through.
	tile.add(avatar);
	tile.add(panel);
	window.add(tile);
	return panel;
});

const gapButton = Ti.UI.createButton({ title: 'Widen gap', top: 410, width: 160, height: 44 });
let wideGap = false;
gapButton.addEventListener('click', () => {
	wideGap = !wideGap;
	panels.forEach(panel => panel.animateCutout({ cutoutGap: wideGap ? 14 : 6, duration: 400 }));
	gapButton.title = wideGap ? 'Restore gap' : 'Widen gap';
});

window.add(gapButton);
window.open();
