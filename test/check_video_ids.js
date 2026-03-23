const playlistData = require('./TH-001-PL01.json');

function logVideoIds(data) {
  console.log(`Playlist ID: ${data.playlist_id}`);
  console.log(`Theme Name: ${data.theme_name}\n`);

  // primary_videos の video_id を確認
  if (data.primary_videos && Array.isArray(data.primary_videos)) {
    console.log('--- Primary Videos ---');
    data.primary_videos.forEach((video, index) => {
      // ここで video.video_id プロパティにアクセスしています
      console.log(`[${index}] video_id: ${video.video_id}, title: ${video.title.substring(0, 20)}...`);
    });
  } else {
    console.log('primary_videos data is missing or invalid.');
  }

  // supplementary_videos の video_id を確認
  if (data.supplementary_videos && Array.isArray(data.supplementary_videos)) {
    console.log('\n--- Supplementary Videos ---');
    data.supplementary_videos.forEach((video, index) => {
      // supplementary_videos も video_id プロパティを持っているか確認
      console.log(`[${index}] video_id: ${video.video_id}, title: ${video.title.substring(0, 20)}...`);
    });
  } else {
    console.log('supplementary_videos data is missing or invalid.');
  }
}

// 関数の実行
logVideoIds(playlistData);