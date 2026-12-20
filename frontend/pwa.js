// 홈 화면에 설치할 수 있도록 서비스 워커를 등록한다
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch((error) => {
            console.error('서비스 워커 등록 실패:', error);
        });
    });
}
