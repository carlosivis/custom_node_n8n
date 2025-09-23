const path = require('path');
const { task, src, dest } = require('gulp');

task('build:icons', copyIcons);

function copyIcons() {
	const nodeSource = path.resolve('custom_nodes', '**', '*.{png,svg}');
	const nodeDestination = path.resolve('dist', 'custom_nodes');

	return src(nodeSource).pipe(dest(nodeDestination));
}
