import React from 'react';
import { SocialIcon } from 'react-social-icons';
import avatarImg from '../assets/avatar.png';

export const Contacts = () => {
  return (
    <div className="contacts-container">
      <div className="contacts-avatar-wrapper">
        <img src={avatarImg} alt="Светлана Братухина" className="contacts-avatar" />
      </div>

      <h1 className="contacts-title">Светлана Братухина</h1>

      <p className="contacts-subtitle">По вопросам сотрудничества пишите сюда:</p>

      <a href="mailto:bratuhinas.illustrator@yandex.ru" className="contacts-email">
        bratuhinas.illustrator@yandex.ru

      </a>

      <div className="contacts-socials">
        <SocialIcon
          url="https://t.me/amelyseamy"
          target="_blank"
          rel="noopener noreferrer"
          bgColor="#000000"
          fgColor="#f2f2f2"
          style={{ width: 48, height: 48 }}
        />
        <SocialIcon
          url="https://www.behance.net/bratuhinasb371"
          target="_blank"
          rel="noopener noreferrer"
          bgColor="#000000"
          fgColor="#ffffff"
          style={{ width: 48, height: 48 }}
        />
        <SocialIcon
          url="https://vk.ru/bratuhinas"
          target="_blank"
          rel="noopener noreferrer"
          bgColor="#0077ff"
          fgColor="#ffffff"
          style={{ width: 48, height: 48 }}
        />
        <SocialIcon
          network='instagram'
          url="https://www.instagram.com/bratuhinas"
          target='_blank' 
          style={{ width: 48, height: 48 }}
          
          />

      </div>
    </div>
  );
};