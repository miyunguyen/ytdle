<script setup lang="ts">
import '~/assets/css/main.css'

const viewVideos = {
  status: false,
  videos: 
  [
    {
      "videoId": "glKIWs2oYu4",
      "title": "Remind Là Một Kẻ Xốu Tính",
      "statistics": {
        "viewCount": 73570,
        "likeCount": 2534,
        "commentCount": 120
      }
    },
    {
      "videoId": "ioaWh0n4oag",
      "title": "BỌN TÔI LỪA ĐẢO GIỎI PHẾT!",
      "statistics": {
        "viewCount": 62677,
        "likeCount": 1574,
        "commentCount": 27
      }
    },
    {
      "videoId": "DztJybqrf54",
      "title": "3 NGÀY SINH NHẬT HOANG DÃ CỦA 3 CẶP KÍNH HÀ ĐÔNG",
      "statistics": {
        "viewCount": 133966,
        "likeCount": 3475,
        "commentCount": 78
      }
    },
  ]
}

const likeVideos = {
  status: false,
  videos: 
  [
    {
      "videoId": "DIhOyjB8xKU",
      "title": "BUỔI SINH NHẬT KỲ QUẶC CỦA @CKG.HK15",
      "statistics": {
        "viewCount": 417618,
        "likeCount": 8163,
        "commentCount": 182
      }
    },
    {
      "videoId": "1OP9b6eUI6M",
      "title": "CHẠY BÃO CẦN PHẢI TỈNH TÁÃÁẠẢO",
      "statistics": {
        "viewCount": 205505,
        "likeCount": 3215,
        "commentCount": 56
      }
    },
    {
      "videoId": "OSyomAwLzYk",
      "title": "CKG CHƠI VALORANT TOÀN THẮNG?!",
      "statistics": {
        "viewCount": 145193,
        "likeCount": 2493,
        "commentCount": 48
      }
    },
  ]
}

const commentVideos = {
  status: false,
  videos:
  [
    {
      "videoId": "ofWWYZ0kMtI",
      "title": "TỔNG HỢP KHOẢNH KHẮC 2023 CÙNG CKG",
      "statistics": {
        "viewCount": 2211982,
        "likeCount": 21086,
        "commentCount": 447
      }
    },
    {
      "videoId": "s2XiNwBOb_g",
      "title": "CKG SỐNG SÓT BÃO TẬN THẾ",
      "statistics": {
        "viewCount": 93587,
        "likeCount": 1629,
        "commentCount": 36
      }
    },
    {
      "videoId": "kSLGlZbqcGk",
      "title": "CKG số đặc biệt: Những bí mật bạn chưa bao giờ biết - Tết Edition",
      "statistics": {
        "viewCount": 213632,
        "likeCount": 9847,
        "commentCount": 286
      }
    },
  ]
}

const videoMap = new Map();

videoMap.set("viewCount", viewVideos);

videoMap.set("likeCount", likeVideos);

videoMap.set("commentCount", commentVideos);

const lastUpdate = "Nov 18 2026";

const videoMapState = useState('videoMapState', () => videoMap);

const current = useState('current', () => 0);
const next = useState('next', () => current.value + 1);
const mode = useState('mode', () => 'viewCount');
const modeText = useState('modeText', () => 'view');

const currentVideos = useState('currentVideos', () => videoMapState.value.get(mode.value));

const currentStat = useState<number>('currentStat', () => currentVideos.value.videos[current.value]?.statistics.viewCount!);
const nextStat = useState<number>('nextStat', () => currentVideos.value.videos[next.value]?.statistics.viewCount!);

const isShowNextStat = useState('showStat', () => false);
const endGame = useState('endGame', () => false);
const blockAction = useState('block', () => false);

const score = useState('score', () => 0);

function reset() {
  current.value = 0;
  next.value = 1;
  currentVideos.value = videoMapState.value.get(mode.value);
  isShowNextStat.value = false;
  endGame.value = false;
  blockAction.value = false;
  score.value = 0;
}
function handleSwitchMode(event: any) {
  mode.value = event.target.value;
  switch (mode.value) {
    case 'viewCount':
      modeText.value = 'view';
      reset();
      currentStat.value = currentVideos.value.videos[current.value]?.statistics.viewCount!;
      nextStat.value = currentVideos.value.videos[next.value]?.statistics.viewCount!;
      break;
    case 'likeCount':
      modeText.value = 'like';
      reset();
      currentStat.value = currentVideos.value.videos[current.value]?.statistics.likeCount!;
      nextStat.value = currentVideos.value.videos[next.value]?.statistics.likeCount!;
      break;
    case 'commentCount':
      modeText.value = 'comment';
      reset();
      currentStat.value = currentVideos.value.videos[current.value]?.statistics.commentCount!;
      nextStat.value = currentVideos.value.videos[next.value]?.statistics.commentCount!;
      break;
  }
}

function handleClick(event: any) {

  let targetNumber = event.target.value;
  let targetStat = null;
  let otherStat = null;

  if (targetNumber == current.value) {
    targetStat = currentStat.value
    otherStat = nextStat.value
  } else {
    targetStat = nextStat.value
    otherStat = currentStat.value
  }

  isShowNextStat.value = true;
  blockAction.value = true;

  setTimeout(() => {
    if (targetStat >= otherStat) {
      score.value++;

      if (score.value == currentVideos.value.videos.length - 1) {
        endGame.value = true;
        blockAction.value = true;
        currentVideos.value.status = true;
      } else {
        isShowNextStat.value = false;
        blockAction.value = false;
        current.value++;
        next.value++;
      }
    } else {
      endGame.value = true;
      blockAction.value = true;
      currentVideos.value.status = true;
    }

  }, 1000)
}

</script>

<template>
  <header>
    <h1>YTDLE</h1>
    <h2>Today's theme: CKG</h2>
    <nav>
      <button :disabled="videoMapState.get('viewCount').status" :value="'viewCount'" @click="handleSwitchMode($event)">View</button>
      <button :disabled="videoMapState.get('likeCount').status" :value="'likeCount'" @click="handleSwitchMode($event)">Like</button>
      <button :disabled="videoMapState.get('commentCount').status" :value="'commentCount'" @click="handleSwitchMode($event)">Comment</button>
    </nav>
  </header>

  <main>
    <h2>Which video has more {{ modeText }} ?</h2>
    <p>Last update: {{ lastUpdate }}</p>
    <p>Score: {{ score }}</p>

    <section>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + currentVideos.videos[current]?.videoId"></iframe>
        <p>{{ formatNumber(currentStat) }} {{ modeText }}s</p>
        <button :disabled="blockAction" :value="current" @click="handleClick($event)">{{ currentVideos.videos[current]?.title
          }}</button>
      </div>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + currentVideos.videos[next]?.videoId"></iframe>
        <p v-bind:style="{ 'visibility': isShowNextStat ? 'visible' : 'hidden' }">{{ formatNumber(nextStat) }} {{
          modeText }}s</p>
        <button :disabled="blockAction" :value="next" @click="handleClick($event)">{{ currentVideos.videos[next]?.title }}</button>
      </div>
    </section>
  </main>

  <Teleport to="body">
    <modal :show="endGame" :score="score" @close="endGame = false">
    </modal>
  </Teleport>

  <footer>
    <p>submit your theme: </p>
    <input type="text" id="theme" />
    <button type="submit">send</button>
  </footer>
</template>
