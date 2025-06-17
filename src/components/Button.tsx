import React, { FC } from 'react';
import { Button } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
}

const CustomButton: FC<CustomButtonProps> = (props) => {
  return <Button title={props.title} onPress={props.onPress} />;
};

export default CustomButton;
