import Typography from '@/components/Typography';
import styles from './style.module.scss';
import Carousel from '../Carousel';
import ImagePicker from '../ImagePicker';

const AboutDescription: React.FC = () => {
  const images: string[] = [
    '/assets/hackathon1.jpg',
    '/assets/hackathon2.jpg',
    '/assets/hackathon3.jpg',
    '/assets/hackathon4.jpg',
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>
          What is DiamondHacks?
        </span>
      </div>
      <div className={styles.carouselContainer}>
        <div className={styles.isDesktop}>
          <Carousel images={images} />
        </div>
        <div className={styles.isMobile}>
          <ImagePicker images={images} />
        </div>
      </div>
      <div className={styles.description}>
        <Typography className={styles.info} variant="body/medium">
          Get ready for DiamondHacks, a thrilling
          <span className={styles.emphasis}> 36-hour hackathon</span> organized by the Association
          for Computing Machinery at UCSD. This year’s theme is Blind Box: a weekend of surprises
          full of collectibles, mystery drops and a few rare secrets waiting to be found. The
          sharpest minds from universities across San Diego will gather to build, collect and see
          what they unbox.
        </Typography>
        <Typography className={styles.info} variant="body/medium">
          Hundreds of hackers will team up to make projects that show off their skills. Choose from
          different <span className={styles.hacks}>creative tracks</span> and{' '}
          <span className={styles.hacks}>attend workshops </span>
          to add new skills to your collection. Join{' '}
          <span className={styles.emphasis}>social events</span> to trade ideas and find the
          teammates who complete your set!
        </Typography>
        <Typography className={styles.bottomText} variant="body/medium">
          Keep your eyes sharp for rare finds along the way. Let’s make our mark and unbox the
          ultimate hack!
        </Typography>
      </div>
    </div>
  );
};

export default AboutDescription;
