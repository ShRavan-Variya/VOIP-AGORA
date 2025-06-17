import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Button, Platform, PermissionsAndroid, StyleSheet } from 'react-native';
import {
  createAgoraRtcEngine,
  IRtcEngine,
  ChannelProfileType,
  ClientRoleType,
} from 'react-native-agora';

const appId = 'c4b8d941383340aa8a9f61a8f4ff4ffa';
const token = '007eJxTYJDbutLtQb1AvEHri9xp/BU7fFe9V6vkYp0keNwz2r/DZ7oCQ7JJkkWKpYmhsYWxsYlBYqJFomWamWGiRZpJGgglevYEZjQEMjJs3n+DiZEBAkF8LobcSt3kjMS8vNQcBgYAkdcgrQ==';
const channelName = 'my-channel';

const HomeScreen = (props: any) => {
  const rtcEngine = useRef<IRtcEngine | null>(null);
  const [joined, setJoined] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.warn('Microphone permission denied');
          return;
        }
      }

      rtcEngine.current = createAgoraRtcEngine();
      rtcEngine.current.initialize({ appId });

      rtcEngine.current.registerEventHandler({
        onJoinChannelSuccess: (connection, elapsed) => {
          console.log('✅ Joined channel:', connection.channelId);
          setJoined(true);
        },
        onUserJoined: (_, remoteUid) => {
          console.log('👤 Remote user joined:', remoteUid);
        },
        onUserOffline: (_, remoteUid) => {
          console.log('📴 Remote user left:', remoteUid);
        },
        onError: (errorCode) => {
          console.error('❌ Agora Error:', errorCode);
        },
      });

      rtcEngine.current.setChannelProfile(ChannelProfileType.ChannelProfileCommunication);
      rtcEngine.current.setClientRole(ClientRoleType.ClientRoleBroadcaster);
      rtcEngine.current.enableAudio();

      rtcEngine.current.setEnableSpeakerphone(true);
      const uid = Math.floor(Math.random() * 10000);
      rtcEngine.current.joinChannel(token, channelName, uid, {
        clientRoleType: ClientRoleType.ClientRoleBroadcaster,
      });
    };

    init();

    return () => {
      rtcEngine.current?.leaveChannel();
      rtcEngine.current?.release();
    };
  }, []);

  const handleLeaveCall = () => {
    rtcEngine.current?.leaveChannel();
    rtcEngine.current?.release();
    setJoined(false);
    props.navigation.goBack(); // 👈 This will return to previous screen
  };

  const toggleMute = () => {
    const mute = !isMuted;
    rtcEngine.current?.muteLocalAudioStream(mute);
    setIsMuted(mute);
  };

  const toggleSpeaker = () => {
    const speakerOn = !isSpeakerOn;
    rtcEngine.current?.setEnableSpeakerphone(speakerOn);
    setIsSpeakerOn(speakerOn);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.status}>
        {joined ? '🎉 Joined Channel' : '⏳ Joining...'}
      </Text>

      {joined && (
        <>
          <Button title={isMuted ? 'Unmute Mic' : 'Mute Mic'} onPress={toggleMute} />
          <View style={styles.spacing} />
          <Button title={isSpeakerOn ? 'Turn Off Speaker' : 'Turn On Speaker'} onPress={toggleSpeaker} />
          <View style={styles.spacing} />
          <Button title="Leave Call" color="red" onPress={handleLeaveCall} />
        </>
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  status: {
    fontSize: 18,
    marginBottom: 20
  },
  spacing: {
    height: 10
  }
});
