import React from 'react';
import { BsInstagram } from 'react-icons/bs';
import { HiOutlineMail } from 'react-icons/hi';

import { profile } from '../data/content';

const SocialMedia = () => (
  <div className="app__social">
    {profile.instagram ? (
      <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <BsInstagram />
      </a>
    ) : (
      <div aria-hidden="true">
        <BsInstagram />
      </div>
    )}
    <a href="mailto:mollymiao0302@gmail.com" aria-label="Email">
      <HiOutlineMail />
    </a>
  </div>
);

export default SocialMedia;
