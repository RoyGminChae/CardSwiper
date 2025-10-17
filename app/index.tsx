import { StyleSheet, Text, View, Pressable, Animated, PanResponder } from 'react-native'
import React, { useState, useRef } from 'react'
import CardComponent from './Card'

type CardSuit = 'heart' | 'spade' | 'clover' | 'poker'

type Card = {
  number: number
  suit: CardSuit
}

const Home = () => {
  // Create array of 36 cards (4 suits × 9 numbers)
  const createDeck = (): Card[] => {
    const suits: CardSuit[] = ['heart', 'spade', 'clover', 'poker']
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    const deck: Card[] = []

    for (const suit of suits) {
      for (const number of numbers) {
        deck.push({ number, suit })
      }
    }

    return deck
  }

  const shuffleDeck = (deck: Card[]): Card[] => {
    const shuffled = [...deck]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const createShuffledDeck = (): Card[] => {
    const deck = createDeck()
    return shuffleDeck(deck)
  }

  const [cards, setCards] = useState(createShuffledDeck())
  const [currentCardIndex, setCurrentCardIndex] = useState(0)

  const pan = useRef(new Animated.ValueXY()).current

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dy < 0) pan.setValue({ x: 0, y: gesture.dy })
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy < -100) {
          Animated.timing(pan, {
            toValue: { x: 0, y: -600 },
            duration: 200,
            useNativeDriver: false,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 })
            setCurrentCardIndex(prev => prev + 1)
          })
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start()
        }
      },
    })
  ).current

  const handleRestart = () => {
    setCards(createShuffledDeck())
    setCurrentCardIndex(0)
  }

  const isDeckEmpty = currentCardIndex >= cards.length

  return (
    <View style={styles.container}>
      {!isDeckEmpty && (
        <>
          <Animated.View style={{ transform: [{ translateY: pan.y }] }} {...panResponder.panHandlers}>
            <CardComponent 
              number={cards[currentCardIndex].number} 
              suit={cards[currentCardIndex].suit} 
            />
          </Animated.View>
          <Text style={styles.info}>Card {currentCardIndex + 1} of {cards.length}</Text>
        </>
      )}
      
      {isDeckEmpty && (
        <View style={styles.endContainer}>
          <Text style={styles.emptyText}>Deck Complete!</Text>
          <Pressable style={styles.restartButton} onPress={handleRestart}>
            <Text style={styles.restartText}>Restart Deck</Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  info: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
    marginTop: 40,
    marginBottom: 20,
  },
  endContainer: {
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  restartButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  restartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
})