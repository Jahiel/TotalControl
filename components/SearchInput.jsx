import { View, TextInput, TouchableOpacity, Image } from "react-native";
import React from "react";
import PropTypes from "prop-types";

import { icons } from "../constants";
const SearchInput = ({ value, handleChangeText }) => {
  return (
    <View className="border-2 border-black-200 w-full h-16 px-4 bg-black-100 rounded-2xl focus:border-secondary items-center flex-row space-x-4">
      <TextInput
        className="text-base mt-0.5 text-white flex-1 font-pregular"
        value={value}
        placeholder="Rechercher un sujet de vidéo"
        placeholderTextColor="#7b7b8b"
        onChangeText={handleChangeText}
      ></TextInput>
      <TouchableOpacity>
        <Image
          source={icons.search}
          className="w-5 h-5"
          resizeMode="contain"
        ></Image>
      </TouchableOpacity>
    </View>
  );
};

SearchInput.propTypes = {
  value: PropTypes.string,
  handleChangeText: PropTypes.func,
};

export default SearchInput;
