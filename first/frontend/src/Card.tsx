import React from 'react';
import { Colors } from './GlobalStyles';
import { type UserDataBase, type UserDataVerbose } from './types';
import PhoneIcon from './assets/icons/phone.svg'
import LetterIcon from './assets/icons/letter.svg'


interface ContactProps {
    text: string;
    icon: string | React.ReactNode; // Может быть URL (string) или SVG-компонент
    iconAlt?: string; // Альтернативный текст для иконки (если это <img>)
}


const contactStyles: Record<string, React.CSSProperties> = {
    mainWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        fontFamily: 'ProximaNovaRegular',
    },
    iconWrapper: {
        display: 'flex',
        width: '24px',
        height: '24px'
    },
    icon: {
        width: '24px',
        height: '24px',
    },
    text: {
        fontSize: '14px',
        color: Colors.greyLike,
        textAlign: 'center', // Set in fig but no really need
    }
};


const Contact: React.FC<ContactProps> = ({ text, icon, iconAlt }) => {

    return (
        <div style={contactStyles.mainWrapper}>
            <div style={contactStyles.iconWrapper}>
                {typeof icon === 'string' ? (
                    <img src={icon} alt={iconAlt} style={contactStyles.icon} />
                ) : (
                    icon
                )}
            </div>
            <span style={contactStyles.text}>{text}</span>
        </div>
    );
};


const cardStyles: Record<string, React.CSSProperties> = {
    mainWrapper: {
        marginTop: '32px',
        width: '356.6px',
        height: '314px',
        padding: '24px',
        border: '1px solid #fff',
        borderRadius: '16px',
        boxShadow: '0 4px 4px rgba(0, 0, 0, 0.2)',
        boxSizing: 'border-box',
    },

    fullName: {
        color: Colors.blackLike,
    },

    contacts: {
        marginTop: '24px',
        height: '60px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        fontFamily: 'ProximaNovaBold'
    },
};


interface CardProps {
    userData: UserDataBase | UserDataVerbose;
    onClick: (userData: UserDataVerbose) => void;
}


export default function Card({ userData, onClick }: CardProps) {

    return (
        <div style={cardStyles.mainWrapper} onClick={() => onClick(userData)}>
            <h2 style={cardStyles.fullName}>{userData.fullName}</h2>
            <div style={cardStyles.contacts}>
                <Contact text={userData.phone} icon={PhoneIcon} />
                <Contact text={userData.email} icon={LetterIcon} />
            </div>
        </div>
    );
};
