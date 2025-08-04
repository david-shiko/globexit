import React from 'react';
import { useState, useEffect } from 'react'
import Modal from './CardVerbose';
import Card from './Card';
import { useUsers } from './Users';
import { Colors } from './GlobalStyles';
import SearchIcon from './assets/icons/search.svg'
import './index.css';
import type { UserDataBase, UserDataVerbose } from './types';


// Не сделал адаптивно потому что нет макета, так бы использовал в основном пропорции .
// Например 1280px это условно 100%, 100vw и 1120px (область карточек) это 0.875 от это числа и т.д.
// Однако нужны медиа пойнты, где вместо масштабирования нужно уже другое расположение.


const sharedStyles = {
  width: '1280px',
  height: '720px',
}


const styles: Record<string, React.CSSProperties> = {
  main: {
    width: sharedStyles.width,
    height: sharedStyles.height,
    overflow: 'auto',
    background: '#fff',
  },
  activeArea: {
    width: '1120px',
    margin: 'auto',
  },
  searchWrapper: {
    display: 'flex',
    alignItems: 'center', // Vertical
    position: 'relative',
    height: '48px',
    margin: '64px auto 0', // Top, side, bottom
    borderRadius: '24px',
  },
  search: {
    width: '100%',
    height: '100%',
    border: `1px solid ${Colors.almostWhite}`,
    borderRadius: '24px',
    fontSize: '24px',
    textAlign: 'center',
    outline: 'none',
    backgroundColor: 'transparent',
    color: Colors.blackLike,
  },
  searchIcon: {
    position: 'absolute',
    width: '24px',
    height: '24px',
    right: '24px',
    pointerEvents: 'none',  // Disable intercept clicks of the input
  },
  cards: {
    marginTop: '32px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '25px',
  },
};


export default function App() {

  const [selectedUser, setSelectedUser] = useState<UserDataVerbose | UserDataBase | null>(null);
  const handleCardClick = (user: UserDataVerbose | UserDataBase) => { setSelectedUser(user); };
  // const { users, loading, error, refetch } = useUsers(searchTerm);
  const { users, loading, error, } = useUsers();
  const [filteredUsers, setFilteredUsers] = useState<UserDataVerbose[]>([]);
  useEffect(() => { setFilteredUsers(users); }, [users]);

const filterUsers = (e: React.ChangeEvent<HTMLInputElement>) => {
  const searchValue = e.target.value.trim().toLowerCase();
  setFilteredUsers(
    searchValue === '' 
      ? users 
      : users.filter(user => user.fullName.toLowerCase().includes(searchValue))
  );
};

  return (
    <>
      <main style={styles.main}>
        <div style={styles.activeArea}>
          <div style={styles.searchWrapper}>
            <input
              // type="search"  // Will do the clear btn which are hard to customizew and will interfere with close btn
              style={styles.search}
              onChange={filterUsers}
            />
            <img src={SearchIcon} alt={'search'} style={styles.searchIcon} />
          </div>
          <div style={styles.cards}>
            {filteredUsers.map(user => (
              <Card
                key={user.id}
                userData={user}
                onClick={handleCardClick}
              />
            ))}
          </div>
        </div>
      </main>
      {/* Модальное окно (рендерится поверх всего) */}
      {selectedUser && (
        <Modal
          userData={selectedUser as UserDataVerbose}
          additionalInfo={'Разработчики используют текст в качестве заполнителя макта страницы. Разработчики используют текст в качестве заполнителя макта страницы.'}
          width={sharedStyles.width}
          height={sharedStyles.height}
          onClick={() => { setSelectedUser(null) }}
        />
      )}
    </>
  )
};
