import React, {useEffect, useRef} from "react";
import {ZegoUIKitPrebuilt} from "@zegocloud/zego-uikit-prebuilt";

const getUrlParams = (search) => {
    const params = new URLSearchParams(search);
    return Object.fromEntries(params.entries());
}
const Index = () => {
    const containerRef = useRef(null);
    useEffect(() => {
        const params = getUrlParams(window.location.search);
        const roomID = params["roomID"] || Math.floor(Math.random() * 10000).toString();
        const userID = params["userID"] || "user" + Math.floor(Math.random() * 10000);
        const userName = userID;
        const appID = 1790573488;
        const serverSecret = "19a3326527b0cb529672ba4b977cdef6";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            roomID,
            userID,
            userName,
        );
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container: containerRef.current, sharedLinks: [{
                name: 'Personal link',
                url:
                    `${window.location.protocol}//
                     ${window.location.host}
                     ${window.location.pathname}?roomID=${roomID}`,
            }],
            scenario: {
                mode: ZegoUIKitPrebuilt.VideoConference,
            },
            turnOnMicrophoneWhenJoining: true,
            turnOnCameraWhenJoining: true,
            showMyMicrophoneToggleButton: true,
            showMyCameraToggleButton: true,
            showAudioVideoSettingsButton: true,
            showScreenSharingButton: true,
            showTextChat: true,
            showUserList: true,
            maxUsers: 2,
            layout: "Auto",
            showLayoutButton: false
        });
    }, []);
    return <div ref={containerRef} style={{width: "100vw", height: "100vh"}}></div>
}
export default Index