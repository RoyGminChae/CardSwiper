import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import heartImage from '../assets/heart.png'
import spadeImage from '../assets/spade.png'
import cloverImage from '../assets/clover.png'
import pokerImage from '../assets/poker.png'

type CardSuit = 'heart' | 'spade' | 'clover' | 'poker'
type Card = {
  number: number
  suit: CardSuit
}

// ES6 imports approach
const images = {
  heart: heartImage,
  spade: spadeImage,
  clover: cloverImage,
  poker: pokerImage,
}

const CardComponent = ({ number, suit }: Card) => {
  const cardWidth = 160
  const cardHeight = 240
  const getSuitImage = (suit: CardSuit) => {
    return images[suit] || images.heart
  }

  const getSuitColor = (suit: CardSuit) => {
    switch (suit) {
      case 'heart':
      case 'poker':
        return '#FF0000' // Red
      case 'spade':
      case 'clover':
        return '#000000' // Black
      default:
        return '#000000'
    }
  }

  return (
    <View style={[styles.card, { width: cardWidth, height: cardHeight }]}>
      {/* Top left number and suit */}
      <View style={styles.topLeft}>
        <Text style={[styles.number, { color: getSuitColor(suit) }]}>{number}</Text>
        <Image source={getSuitImage(suit)} style={styles.smallSuit} />
      </View>

      {/* Center suit */}
      <View style={styles.center}>
        <Image source={getSuitImage(suit)} style={styles.largeSuit} />
      </View>

      {/* Bottom right number and suit (rotated) */}
      <View style={styles.bottomRight}>
        <Image source={getSuitImage(suit)} style={[styles.smallSuit, styles.rotated]} />
        <Text style={[styles.number, styles.rotated, { color: getSuitColor(suit) }]}>{number}</Text>
      </View>
    </View>
  )
}

export default CardComponent

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#000',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  topLeft: {
    position: 'absolute',
    top: 12,
    left: 12,
    alignItems: 'center',
  },
  bottomRight: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  number: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  smallSuit: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  largeSuit: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
  },
  rotated: {
    transform: [{ rotate: '180deg' }],
  },
})