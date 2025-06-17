import {useEffect, useState, useRef, useCallback} from 'react';
import {Platform} from 'react-native';
import {ChannelProfileType, ClientRoleType, createAgoraRtcEngine} from 'react-native-agora';
import {requestAudioPermission} from './permissions';

export const useRequestAudioHook = () => {
  useEffect(() => {
    if (Platform.OS === 'android') {
      requestAudioPermission().then(() => {
        console.log('requested!');
      });
    }
  }, []);
};

const appId = 'c4b8d941383340aa8a9f61a8f4ff4ffa';
const token = '007eJxTYJDbutLtQb1AvEHri9xp/BU7fFe9V6vkYp0keNwz2r/DZ7oCQ7JJkkWKpYmhsYWxsYlBYqJFomWamWGiRZpJGgglevYEZjQEMjJs3n+DiZEBAkF8LobcSt3kjMS8vNQcBgYAkdcgrQ==';

export const useInitializeAgora = () => {
  const rtcEngine: any = useRef(null);

  const [channelName, setChannelName] = useState('my-channel');
  const [joinSucceed, setJoinSucceed] = useState(false);
  const [peerIds, setPeerIds] = useState([]);
  const [isMute, setIsMute] = useState(false);
  const [isSpeakerEnable, setIsSpeakerEnable] = useState(true);

  const initAgora = useCallback(async () => {
    rtcEngine.current = createAgoraRtcEngine();
    const agoraEngine = rtcEngine.current;
    await agoraEngine.initialize({ appId: appId });

    await rtcEngine.current?.enableAudio();
    await rtcEngine.current?.muteLocalAudioStream(false);
    await rtcEngine.current?.setEnableSpeakerphone(true);

    rtcEngine.current?.addListener('UserJoined', (uid: any, elapsed: any) => {
      console.log('UserJoined', uid, elapsed);

      setPeerIds((peerIdsLocal: any) => {
        if (peerIdsLocal.indexOf(uid) === -1) {
          return [...peerIdsLocal, uid];
        }

        return peerIdsLocal;
      });
    });

    rtcEngine.current?.addListener('UserOffline', (uid: any, reason: any) => {
      console.log('UserOffline', uid, reason);

      setPeerIds((peerIdsLocal) => {
        return peerIdsLocal.filter((id) => id !== uid);
      });
    });

    rtcEngine.current?.addListener(
      'JoinChannelSuccess',
      (channel: any, uid: any, elapsed: any) => {
        console.log('JoinChannelSuccess', channel, uid, elapsed);

        setJoinSucceed(true);

        setPeerIds((peerIdsLocal) => {
          return [...peerIdsLocal, uid];
        });
      },
    );

    rtcEngine.current?.addListener('Error', (error: any) => {
      console.log('Error', error);
    });
  }, []);

  const joinChannel = useCallback(async () => {
    console.log('Channel Name :: > ', channelName);
    // console.log('RTC ENGINE :: > ', rtcEngine.current?.);

    await rtcEngine.current?.joinChannel(token, channelName, null, {
        // Set channel profile to live broadcast
        channelProfile: ChannelProfileType.ChannelProfileCommunication,
        // Set user role to broadcaster
        clientRoleType: ClientRoleType.ClientRoleBroadcaster,
        // Publish audio collected by the microphone
        publishMicrophoneTrack: true,
        // Publish video collected by the camera
        publishCameraTrack: true,
        // Automatically subscribe to all audio streams
        autoSubscribeAudio: true,
        // Automatically subscribe to all video streams
        autoSubscribeVideo: true,
    });
  }, [channelName]);

  const leaveChannel = useCallback(async () => {
    await rtcEngine.current?.leaveChannel();

    setPeerIds([]);
    setJoinSucceed(false);
  }, []);

  const toggleIsMute = useCallback(async () => {
    await rtcEngine.current?.muteLocalAudioStream(!isMute);
    setIsMute(!isMute);
  }, [isMute]);

  const toggleIsSpeakerEnable = useCallback(async () => {
    await rtcEngine.current?.setEnableSpeakerphone(!isSpeakerEnable);
    setIsSpeakerEnable(!isSpeakerEnable);
  }, [isSpeakerEnable]);

  const destroyAgoraEngine = useCallback(async () => {
    await rtcEngine.current?.destroy();
  }, []);

  useEffect(() => {
    initAgora();

    return () => {
      destroyAgoraEngine();
    };
  }, [destroyAgoraEngine, initAgora]);

  return {
    channelName,
    isMute,
    isSpeakerEnable,
    joinSucceed,
    peerIds,
    setChannelName,
    joinChannel,
    leaveChannel,
    toggleIsMute,
    toggleIsSpeakerEnable,
  };
};
