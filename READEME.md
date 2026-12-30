# Ice Scream Lab: Creepy Ice-Cream Combinations Hub

## Project Title  
**Ice Scream Lab**

---

## Project Overview  
Ice Scream Lab is an interactive web application where users can log in and share the most bizarre and unsettling ice cream flavor combinations. Users can express creativity, engage with others, and explore unique concoctions with features like likes, dislikes, comments, and search functionality. The project brings a fun, light-hearted twist to user engagement while demonstrating core web development concepts.

---

## Key Features  
- **User Authentication**  
  - Secure login and registration system for personalized user experiences.

- **CRUD Operations**  
  - **Create**: Users can post new entries with images and descriptions of their creepy ice cream combinations.  
  - **Read**: Display all posts in a dynamic feed with search and filter capabilities.  
  - **Update**: Users can edit their posts, including images and descriptions.  
  - **Delete**: Users can delete their posts if they find them irrelevant.

- **Like/Dislike System**  
  - Visitors can react to posts by liking or disliking them.

- **Comment Section** *(Optional)*  
  - Users can leave comments on posts for deeper engagement.

- **Search Functionality**  
  - A dynamic search bar to locate posts easily.

---

## Tech Stack  
- **Frontend**: React.js, Vite, HTML, CSS  
- **Backend**: Node.js, Express.js  
- **Database**: MongoDB (with Mongoose ORM)  
- **Authentication**: Session storage for secure username/password management, with an option to use Firebase Auth.  
- **Development Tools**: GitHub for version control, Postman/Bruno for API testing.  
- **Optional Additions**: Background jobs, caching, SSR (Server-Side Rendering), Docker for containerization, benchmarking, and scaling.

---

## Run the frontend
Needs Node.js 20.19 or newer.

```bash
npm install --prefix frontend
npm run dev --prefix frontend
```

The site runs on its own, without the backend. Votes, notes, handles and new batches are saved in the visitor's browser (`localStorage`), so each visitor only sees their own.

| Folder in `frontend/src` | What is in it |
|---|---|
| `data/flavors.js` | Starting flavors, shelves, bases and pantry items |
| `pages/` | Archive, flavor details, mix and edit form, maker pages and My lab, log in, not found |
| `components/` | Header, cards, Chaos Board, scoop drawings, taste chart, dare machine, animations |
| `lib/` | Scoring, search, sorting, taste blending, validation and browser storage |

Check it with `npm test`, `npm run lint` and `npm run build` inside `frontend`.

---

## Why This Project?  
1. **Creativity & Uniqueness**  
   - Combines technical skills with a creative concept to make a fun, engaging application.  
2. **Skill Development**  
   - Strengthens front-end skills with React.js and UI design.  
   - Builds experience in API development, database integration, and secure user authentication.  
   - Provides hands-on practice with CRUD operations.  
3. **Engagement & Value**  
   - Encourages user interaction through unique features like likes, dislikes, and comments.  
   - Offers real-world practice with modern web development technologies.
  Render deployed link
   - https://s62-ice-scream-lab-2.onrender.com

  Deployment Link 
  -https://s62-ice-scream-lab1.pages.dev/
---s
