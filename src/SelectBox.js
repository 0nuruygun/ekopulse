import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native';


const SelectBox = ({ options, onSelect, selectedIndex, isOpen, onToggle }) => {
    const handleSelect = (index) => {
      onSelect(index);
      onToggle();
    };
    return (
      <View style={styles.selectView}>
        <TouchableOpacity style={[styles.select, styles.selectedItem]} onPress={onToggle}>
          <Text style={styles.selectText}>{(selectedIndex === null)? 'Seçiniz':options[selectedIndex]}</Text>
          <Image style={styles.iconSize} source={require('./img/down.png')} />
        </TouchableOpacity>
        {isOpen && (
          <View style={styles.optionsContainer}>
            <ScrollView style={styles.scrollView}>
              {options.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.selectOption, styles.selectedItem]}
                  onPress={() => handleSelect(index)} // -1: "Seçiniz" seçeneği için
                >
                  <Text style={styles.selectText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    );
  };

const styles = StyleSheet.create({
  selectView: {
    width: '100%',
    marginBottom: 10,
  },
  select: {
    zIndex: 1,
  },
  selectedItem: {
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    marginTop: 5
  },
  optionsContainer: {
    position: 'absolute',
    top: 45,
    width: '100%',
    zIndex: 999,
    borderRadius: 10, 
    borderWidth:1,
    padding:20,
    backgroundColor:'#fff'
  },
  scrollView: {
    backgroundColor: '#fff',
  },
  iconSize: {
    width: 25,
    height: 25,
    margin: 5,
  },
  selectText: {
    textAlign: 'left',
    margin: 8,
    width: '70%',
  },
});

export default SelectBox;