import type {ListenedMusic} from "@/components/Card/ListenedCard";

const WS_URL = process.env.NEXT_PUBLIC_SERVER?.replace("http://", "wss://") || "ws://localhost:8000";

export default function createPostTopLiveSocket(handle: string) {
    let ws: WebSocket | null = null;
    let isStopped = false;
    const onVideoUpdateCallbacks: Array<(data: any) => void> = [];
    const onListenRecordedCallbacks: Array<(play: ListenedMusic) => void> = [];

    function connect() {
        ws = new WebSocket(WS_URL);

        ws.onopen = () => {
            console.log("WebSocket connection opened");
        };

        ws.onmessage = event => {
            console.log("WebSocket message received:", event.data);
            const {d, op} = JSON.parse(event.data.toString());
            if (op === 100) {
                // Declare Intent - Evesdrop
                if (!ws) return;
                ws.send(
                    JSON.stringify({
                        op: 2,
                        d: {
                            handle: handle,
                        },
                    }),
                );
            } else if (op === 105) {
                // Currently Listening Data
                for (const callback of onVideoUpdateCallbacks) {
                    callback(d);
                }
            } else if (op === 106) {
                // Listen Recorded - the newest history entry
                for (const callback of onListenRecordedCallbacks) {
                    callback(d);
                }
            }
        };

        ws.onclose = () => {
            // Reconnect only after a drop, so a closed profile does not keep a socket alive
            if (isStopped) return;
            console.log("WebSocket connection closed, reconnecting...");
            setTimeout(connect, 1000);
        };

        ws.onerror = error => {
            console.error("WebSocket error:", error);
            if (!ws) return;
            ws.close();
        };
    }

    function disconnect() {
        isStopped = true;
        if (ws) {
            ws.close();
            ws = null;
        }
    }

    return {
        connect,
        onVideoUpdate: (callback: (data: any) => void) => {
            onVideoUpdateCallbacks.push(callback);
        },
        onListenRecorded: (callback: (play: ListenedMusic) => void) => {
            onListenRecordedCallbacks.push(callback);
        },
        disconnect,
    };
}
