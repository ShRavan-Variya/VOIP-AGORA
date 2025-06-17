import {StyleSheet} from 'react-native';
import Theme from '@app/theme/Theme';

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
  },
  channelInputContainer: {
    padding: 10,
  },
  joinLeaveButtonContainer: {
    padding: 10,
  },
  usersListContainer: {
    padding: 10,
  },
  floatRight: {
    position: 'absolute',
    right: 10,
    bottom: 40,
    width: 80,
  },
  floatLeft: {
    position: 'absolute',
    left: 10,
    bottom: 40,
    width: 150,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
  },
});

export default styles;
