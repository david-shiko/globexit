import React, { useState, useRef, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Colors } from './GlobalStyles';
import CloseBtnIcon from './assets/icons/closeBtn.svg'
import { type UserDataVerbose } from './types';


const cardVerboseFieldStyles: Record<string, React.CSSProperties> = {
    mainWrapper: {
        display: "grid",
        gridTemplateColumns: "max-content 1fr", // Первая колонка - под title (автоширина), вторая - под value
        columnGap: "40px",
        lineHeight: '24px',
    },
    title: {
        color: Colors.blackLike,
    },
    value: {
        color: Colors.greyLike,
        fontFamily: 'ProximaNovaRegular',
    },
    // Department field has another lineHeight, probably fig typo 
};


interface CardVerboseFieldProps {
    title: string;
    value: string;
}


const CardVerboseField: React.FC<CardVerboseFieldProps> = ({ title, value, }) => {

    return (
        <div style={cardVerboseFieldStyles.mainWrapper}>
            <span style={cardVerboseFieldStyles.title}>{title}:</span>
            <span style={cardVerboseFieldStyles.value}>{value}</span>
        </div>
    );
};


const cardVerboseStyles: Record<string, React.CSSProperties> = {
    bluredArea: {
        position: 'fixed',
        backgroundColor: 'rgba(188, 195, 208, 0.5)',
        display: 'flex',
        justifyContent: 'center', // Центр по горизонтали
        alignItems: 'center',    // Центр по вертикали
    },
    activeArea: {
        width: '500px',
        padding: '24px',
        boxSizing: 'border-box',
        backgroundColor: '#fff',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        rowGap: '40px',
        textAlign: 'left',
    },
    fullNameWrapper: {
        display: 'flex',
        justifyContent: 'space-between', // Центр по горизонтали
        alignItems: 'center',    // Центр по вертикали
    },
    fullName: {
        color: Colors.blackLike,
        margin: '0',
        lineHeight: '30px',
    },
    closeBtnIcon: {
        width: '20px',
        height: '20px',
    },
    fields: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: '14px',
    },
    additionalInfo: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: '12px',
    },
    additionalInfoTitle: {
        lineHeight: '24px',
        letterSpacing: '0%',
        color: Colors.blackLike,
    },
    additionalInfoValue: {
        lineHeight: '18px',
        color: Colors.greyLike,
        fontFamily: 'ProximaNovaRegular',
    },
};


interface CardVerboseProps {
    userData: UserDataVerbose;
    additionalInfo?: string;
    width: string | number,
    height: string | number,
    onClick: () => void;
}


export default function CardVerbose({ userData, width, height, additionalInfo, onClick }: CardVerboseProps) {
    const titleRefs = useRef<HTMLSpanElement[]>([]);

    useEffect(() => {
        const maxWidth = Math.max(...titleRefs.current.map(el => (el.querySelector('span:first-child') as HTMLElement)?.offsetWidth || 0));
        titleRefs.current.forEach(el => { (el.querySelector('span:first-child') as HTMLElement).style.width = `${maxWidth}px`; });
    }, []); // Пустой массив зависимостей = только после монтирования

    return ReactDOM.createPortal(
        <div style={{ ...cardVerboseStyles.bluredArea, width, height }} onClick={onClick}>
            <div style={cardVerboseStyles.activeArea} onClick={(e) => { e.stopPropagation(); }}>
                <div style={cardVerboseStyles.fullNameWrapper}>
                    <h2 style={cardVerboseStyles.fullName}>{userData.fullName}</h2>
                    <img src={CloseBtnIcon} alt={'search'} style={cardVerboseStyles.closeBtnIcon} onClick={onClick}/>
                </div>
                <div style={cardVerboseStyles.fields}>
                    <div ref={el => { el && (titleRefs.current[0] = el) }}><CardVerboseField title={'Телефон'} value={userData.phone} /></div>
                    <div ref={el => { el && (titleRefs.current[1] = el) }}><CardVerboseField title={'Почта'} value={userData.email} /></div>
                    <div ref={el => { el && (titleRefs.current[2] = el) }}><CardVerboseField title={'Дата приема'} value={userData.hireDate.toLocaleDateString('ru-RU')} /></div>
                    <div ref={el => { el && (titleRefs.current[3] = el) }}><CardVerboseField title={'Должность'} value={userData.position} /></div>
                    <div ref={el => { el && (titleRefs.current[4] = el) }}><CardVerboseField title={'Подразделение'} value={userData.department} /></div>
                </div>
                <div style={cardVerboseStyles.additionalInfo}>
                    <span style={cardVerboseStyles.additionalInfoTitle}>{'Дополнительная информация:'}</span>
                    <span style={cardVerboseStyles.additionalInfoValue}>{additionalInfo}</span>
                </div>
            </div>
        </div>,
        document.body,
    )
};