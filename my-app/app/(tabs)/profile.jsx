import React, { Component, useEffect, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native'
import {useRouter} from 'expo-router'

import {useAuthStore} from '../../store/authStore'
import styles from '../../assets/styles/profile.styles'
import ProfileHeader from '../../components/ProfileHeader'
import LogoutButton from '../../components/LogoutButton'
import { Ionicons } from '@expo/vector-icons'
import {Image} from 'expo-image'
import COLORS from '../../constants/colors'

export default function Profile(){
  const[books,setBooks]=useState([])
  const [isLoading,setIsLoading]=useState(true)
  const[refreshing,setRefreshing]=useState(false)
  const [deleteBookId,setDeleteBookId]=useState(null)
  const router=useRouter()
  const {token}=useAuthStore()
  const sleep=(ms)=>new Promise((resolve)=>setTimeout(resolve,ms))
  const confirmDelete=(bookId)=>{
    Alert.alert("Delete Recommendations","Are you sure you want to delete  this recommendation",[
      {text:"Cancel",style:"cancel"},
      {text:"Delete",style:"destructive",onPress:()=>handleDeleteBook(bookId)}
    ])
  }

  const handleRefresh=async()=>{
    setRefreshing(true)
    await sleep(500)
    await fetchData()
    setRefreshing(false)

  }
  
  const handleDeleteBook=async(bookId)=>{
      try {
        setDeleteBookId(bookId)
        const response=await fetch(`http://192.168.154.236:3000/api/books/${bookId}`,{
          method:"DELETE",
          headers:{Authorization: `Bearer ${token}`}
        })
        const data=await response.json()
        setBooks(books.filter((book)=>book._id!==bookId))
        Alert.alert("Success","Recommendations deleted successfully")
        if(!response.ok){
          throw new Error(data.message || "Failed to delete book")
        }

      } catch (error) {
        Alert.alert(error.message || "Some error occurred")
      }finally{
        setDeleteBookId(null)
      }
  }

  const renderRatingStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? "star" : "star-outline"}
          size={16}
          color={i <= rating ? "#f4b400" : COLORS.textSecondary}
          style={{ marginRight: 2 }}
        />
      )
    }
    return stars;
  }

  const renderBookItem=({item})=>{
     return(
         <View style={styles.bookItem}>
        <Image source={item.image} style={styles.bookImage}/>
        <View style={styles.bookInfo}>
            <Text style={styles.bookTitle}>{item.title}</Text>
            <View style={styles.ratingContainer}>{renderRatingStars(item.rating)}</View>
            <Text style={styles.bookCaption} numberOfLines={2}>{item.caption}</Text>
            <Text style={styles.bookDate}>{new Date(item.createdAt).toLocaleString()}</Text>
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={()=>confirmDelete(item._id)}>
             {deleteBookId===item._id?(
              <ActivityIndicator size="small" color={COLORS.primary}/>
             ):(
               <Ionicons name='trash-outline' size={20} color={COLORS.primary} />
             )
             }
            </TouchableOpacity>
      </View>
     )
  }

  

  const fetchData=async()=>{
    try {
      const response=await fetch('http://192.168.154.236:3000/api/books/user',{
        method:"GET",
        headers:{Authorization :`Bearer ${token}`}
      });
      const data=await response.json()
      if(!response.ok){
        throw new Error(data.message||"Failed to fetch books")
      }   
      setBooks(data.books)
      console.log(data)
    } catch (error) {
      console.log("Some Error occured")
      Alert.alert("Error failed to fetch profile please refresh the page")
    }finally{
      setIsLoading(false)
    }
  }

  useEffect(()=>{
    fetchData()
  },[])
    return (
      <View style={styles.container}>
        <ProfileHeader/>
        <LogoutButton/>
        <View style={styles.booksHeader}>
            <Text style={styles.bookTitle}>Your Recommendations</Text>
            <Text style={styles.booksCount}>{books.totalBooks} books</Text>
        </View>
        <FlatList
          data={books}
          renderItem={renderBookItem}
          keyExtractor={(item)=>item._id}
          contentContainerStyle={styles.booksList}
          refreshControl={
            <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh} 
                colors={[COLORS.primary]}
                tintColor={COLORS.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
                <Ionicons
                    name='book-outline'
                    size={50}
                    color={COLORS.textSecondary}
                />
                <Text style={styles.emptyText}>No recommendations</Text>
                <TouchableOpacity style={styles.addButton} onPress={()=>router.push('/create')}>
                  <Text style={styles.addButtonText}>Add your first book</Text>

                </TouchableOpacity>
            </View>
          }
        />
      </View>
    )
}
