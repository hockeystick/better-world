const gulp = require('gulp');
const imagemin = require('gulp-imagemin');

// Image optimization task
function optimizeImages() {
	return gulp.src('./raw_images/*')
		.pipe(imagemin([
			imagemin.gifsicle({ interlaced: true }),
			imagemin.mozjpeg({ quality: 85, progressive: true }),
			imagemin.optipng({ optimizationLevel: 5 }),
			imagemin.svgo({
				plugins: [
					{ removeViewBox: false },
					{ cleanupIDs: false }
				]
			})
		]))
		.pipe(gulp.dest('./public/images'));
}

// Export tasks
exports.default = optimizeImages;
exports.images = optimizeImages;