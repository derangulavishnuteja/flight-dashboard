const firebaseConfig = {
  apiKey: "AIzaSyCXE9x_8VqEzCRoxvw95C5l3Yxk4Ol28yg",
  authDomain: "my-vishnu.firebaseapp.com",
  databaseURL: "https://my-vishnu-default-rtdb.firebaseio.com",
  projectId: "my-vishnu",
  storageBucket: "my-vishnu.appspot.com",
  messagingSenderId: "155414025554",
  appId: "1:155414025554:web:a347ad0244ccb98501568b",
  measurementId: "G-D1BTP6MEW3"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const auth = firebase.auth();