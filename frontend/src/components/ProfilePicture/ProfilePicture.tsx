import styles from './ProfilePicture.module.css';

interface ProfilePictureProps {
  size?: number;
}

const ProfilePicture = (props: ProfilePictureProps) => {
  const size = props.size ? props.size : 32;
  return (
    <div
      className={styles.profilePicture}
      style={{ width: `${size}px` }}
      aria-label='Profile picture'
    />
  );
};

export default ProfilePicture;
