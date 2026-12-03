import { CARD_META, NOTE_LINES } from "../data/cardContent";
import FloatingSticker from "./FloatingSticker";
import { PawMark } from "./ImperialMotifs";

export default function ShortNoteCard() {
  return (
    <section className="card-block note-card" aria-label="小狗的生日留言">
      <div className="note-top">
        <span className="note-salutation">{CARD_META.recipient}：</span>
        <span className="note-tag">
          <PawMark className="note-tag-paw" />
          小狗手记
        </span>
      </div>

      <div className="note-lines">
        {NOTE_LINES.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </div>

      <div className="note-footer">
        <div className="note-sign">
          <span>超爱爸爸的，</span>
          <strong>
            {CARD_META.sender} <small>{CARD_META.senderTag}</small>
          </strong>
        </div>

        <div className="note-footer-right">
          <FloatingSticker
            src="/stickers/friends-pose.webp"
            alt="龙袍小狗和小熊猫贴贴"
            bubble="远程捏捏肩～"
            className="section-buddy buddy-note"
            bubbleAlign="right"
          />
          <div className="vermilion-chop" aria-label="小狗亲印">
            <span>小狗</span>
            <span>亲印</span>
          </div>
        </div>
      </div>
    </section>
  );
}
