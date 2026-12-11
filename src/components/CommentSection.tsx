import { FormEvent, useEffect, useState } from 'react';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { CategorySlug, CommentItem } from '../types/news';

interface CommentSectionProps {
  articleId: string;
  categorySlug?: Exclude<CategorySlug, 'beranda'>;
}

const CATEGORY_COMMENT_POOLS: Record<
  Exclude<CategorySlug, 'beranda'>,
  CommentItem[][]
> = {
  nasional: [
    [
      {
        id: 'nas-1a',
        author: 'RENDRA PRATAMA, S.IP.',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 14:20',
        content:
          'Semoga kebijakan ini benar-benar dikawal pelaksanaannya di lapangan agar manfaatnya langsung dirasakan masyarakat luas.',
        replies: [
          {
            id: 'nas-1a-r1',
            author: 'NADIA KUSUMAWATI, M.Si.',
            avatar: FIGMA_ASSETS.avatarCurrentUser,
            timestamp: '11 Des 2026 14:48',
            content:
              'Setuju sekali, transparansi dan evaluasi berkala di daerah juga sangat penting.',
          },
        ],
      },
    ],
    [
      {
        id: 'nas-2a',
        author: 'BAGUS SETIAWAN',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 10:15',
        content:
          'Terima kasih atas rangkuman informasinya, sangat membantu mengikuti perkembangan isu nasional hari ini.',
        replies: [
          {
            id: 'nas-2a-r1',
            author: 'DINA RIKHA RIYANAWATI, S.Pd',
            avatar: FIGMA_ASSETS.avatarCommenter2,
            timestamp: '11 Des 2026 11:02',
            content:
              'Betul, kita tunggu keterangan lanjutan dari instansi terkait dalam beberapa hari ke depan.',
          },
        ],
      },
    ],
  ],
  internasional: [
    [
      {
        id: 'int-1a',
        author: 'FARHAN ADITYA, B.A.',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 13:10',
        content:
          'Dinamika geopolitik global belakangan ini memang bergerak cepat, menarik melihat bagaimana dampaknya ke kawasan Asia Tenggara.',
        replies: [
          {
            id: 'int-1a-r1',
            author: 'SINTA MAHARANI',
            avatar: FIGMA_ASSETS.avatarCommenter2,
            timestamp: '11 Des 2026 13:45',
            content:
              'Terutama dari sisi rantai pasok dan diplomasi ekonomi kita ke depannya.',
          },
        ],
      },
    ],
    [
      {
        id: 'int-2a',
        author: 'HENDRA WIJAYA',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 09:30',
        content:
          'Liputan luar negerinya cukup berimbang. Semoga situasi di sana segera kondusif dan jalur diplomasi dikedepankan.',
        replies: [],
      },
    ],
  ],
  ekonomi: [
    [
      {
        id: 'eko-1a',
        author: 'ARIEF BUDIMAN, S.E.',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 15:05',
        content:
          'Sentimen pasar hari ini cukup positif, semoga stabilitas nilai tukar dan daya beli sektor riil tetap terjaga hingga akhir kuartal.',
        replies: [
          {
            id: 'eko-1a-r1',
            author: 'PUTRI RAHMADANI, M.M.',
            avatar: FIGMA_ASSETS.avatarCommenter2,
            timestamp: '11 Des 2026 15:22',
            content:
              'Benar Pak, pelaku UMKM juga berharap suku bunga tetap bersahabat tahun depan.',
          },
        ],
      },
    ],
    [
      {
        id: 'eko-2a',
        author: 'KEVIN SANTOSO',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 11:40',
        content:
          'Data pertumbuhan investasi di sektor industri ini menarik untuk dicermati oleh para pelaku usaha lokal.',
        replies: [],
      },
    ],
  ],
  olahraga: [
    [
      {
        id: 'ola-1a',
        author: 'DIMAS PRASETYO',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 16:12',
        content:
          'Pertandingan tadi benar-benar seru! Konsistensi permainan dan mental bertanding atlet kita makin matang di level internasional.',
        replies: [
          {
            id: 'ola-1a-r1',
            author: 'REZA KURNIAWAN',
            avatar: FIGMA_ASSETS.avatarCurrentUser,
            timestamp: '11 Des 2026 16:30',
            content:
              'Semoga stamina tetap terjaga untuk babak berikutnya, peluang juara terbuka lebar!',
          },
        ],
      },
    ],
    [
      {
        id: 'ola-2a',
        author: 'LUKMAN HAKIM',
        avatar: FIGMA_ASSETS.avatarCommenter2,
        timestamp: '11 Des 2026 12:50',
        content:
          'Strategi pelatih di paruh kedua patut diapresiasi, transisi bertahan ke menyerangnya jauh lebih rapi.',
        replies: [
          {
            id: 'ola-2a-r1',
            author: 'ANDI SAPUTRA',
            avatar: FIGMA_ASSETS.avatarCommenter1,
            timestamp: '11 Des 2026 13:18',
            content:
              'Setuju, rotasi pemain cadangannya juga sangat tepat waktu.',
          },
        ],
      },
    ],
  ],
  teknologi: [
    [
      {
        id: 'tek-1a',
        author: 'YOGA PRADANA, S.Kom.',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 14:05',
        content:
          'Perkembangan inovasi digital dan AI tahun ini luar biasa pesat, tinggal bagaimana keamanan data pengguna tetap jadi prioritas utama.',
        replies: [
          {
            id: 'tek-1a-r1',
            author: 'CLARA NATHANIA',
            avatar: FIGMA_ASSETS.avatarCommenter2,
            timestamp: '11 Des 2026 14:32',
            content:
              'Betul banget, literasi keamanan siber masyarakat juga harus ikut ditingkatkan.',
          },
        ],
      },
    ],
    [
      {
        id: 'tek-2a',
        author: 'FAJAR NUGROHO',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 10:45',
        content:
          'Fitur barunya cukup menjanjikan untuk efisiensi kerja sehari-hari, penasaran kapan rilis resmi di pasar Indonesia.',
        replies: [],
      },
    ],
  ],
  hiburan: [
    [
      {
        id: 'hib-1a',
        author: 'MELISA ANGGRAINI',
        avatar: FIGMA_ASSETS.avatarCommenter2,
        timestamp: '11 Des 2026 15:40',
        content:
          'Wah akhirnya ada kabar terbaru soal karya ini! Kualitas produksi industri kreatif kita belakangan makin keren.',
        replies: [
          {
            id: 'hib-1a-r1',
            author: 'DANANG WIBOWO',
            avatar: FIGMA_ASSETS.avatarCommenter1,
            timestamp: '11 Des 2026 16:02',
            content:
              'Cocok banget masuk daftar tontonan bareng keluarga akhir pekan ini.',
          },
        ],
      },
    ],
    [
      {
        id: 'hib-2a',
        author: 'TIARA KHAIRUNNISA',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 11:25',
        content:
          'Senang melihat makin banyak talenta muda tanah air yang mendapat apresiasi luas dari publik.',
        replies: [],
      },
    ],
  ],
  'gaya-hidup': [
    [
      {
        id: 'gay-1a',
        author: 'DR. RATNA SARI',
        avatar: FIGMA_ASSETS.avatarCommenter2,
        timestamp: '11 Des 2026 09:50',
        content:
          'Tips yang sangat bermanfaat! Pola hidup seimbang dan istirahat cukup memang sering disepelekan di tengah kesibukan.',
        replies: [
          {
            id: 'gay-1a-r1',
            author: 'BIMA ARYASATYA',
            avatar: FIGMA_ASSETS.avatarCurrentUser,
            timestamp: '11 Des 2026 10:19',
            content:
              'Terima kasih pengingatnya Dok, mulai minggu ini mau coba rutin olahraga pagi juga.',
          },
        ],
      },
    ],
    [
      {
        id: 'gay-2a',
        author: ' INTAN PERMATASARI',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 13:05',
        content:
          'Informasinya praktis dan mudah diterapkan sehari-hari. Ditunggu artikel ulasan gaya hidup sehat berikutnya!',
        replies: [],
      },
    ],
  ],
  terbaru: [
    [
      {
        id: 'ter-1a',
        author: 'TAUFIK HIDAYATULLAH',
        avatar: FIGMA_ASSETS.avatarCommenter1,
        timestamp: '11 Des 2026 14:55',
        content:
          'Update beritanya cepat dan ringkas. Senang bisa membandingkan berita terkini dari beberapa portal sekaligus di satu tempat.',
        replies: [
          {
            id: 'ter-1a-r1',
            author: ' DINA RIKHA RIYANAWATI, S.Pd',
            avatar: FIGMA_ASSETS.avatarCommenter2,
            timestamp: '11 Des 2026 15:14',
            content:
              'Setuju, tampilannya juga bersih dan nyaman dibaca baik lewat laptop maupun HP.',
          },
        ],
      },
    ],
    [
      {
        id: 'ter-2a',
        author: 'GILANG RAMADHAN',
        avatar: FIGMA_ASSETS.avatarCurrentUser,
        timestamp: '11 Des 2026 12:10',
        content:
          'Informasi yang sangat relevan dengan perkembangan hari ini, semoga terus menyajikan berita yang akurat.',
        replies: [],
      },
    ],
  ],
};

function getContextualDefaultComments(
  articleId: string,
  categorySlug: Exclude<CategorySlug, 'beranda'> = 'terbaru'
): CommentItem[] {
  const pool = CATEGORY_COMMENT_POOLS[categorySlug] ?? CATEGORY_COMMENT_POOLS.terbaru;
  let hash = 0;
  for (let i = 0; i < articleId.length; i++) {
    hash = (hash * 31 + articleId.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

function formatCurrentTimestamp(): string {
  const now = new Date();
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];
  const day = String(now.getDate()).padStart(2, '0');
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} ${hrs}:${mins}`;
}

export default function CommentSection({
  articleId,
  categorySlug = 'terbaru',
}: CommentSectionProps) {
  const storageKey = `berita_kini_comments_v2_${articleId}`;
  const [comments, setComments] = useState<CommentItem[]>(() =>
    getContextualDefaultComments(articleId, categorySlug)
  );
  const [newComment, setNewComment] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [page, setPage] = useState(1);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as CommentItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setComments(parsed);
          setPage(1);
          return;
        }
      }
    } catch {
      // Fallback to contextual defaults
    }
    setComments(getContextualDefaultComments(articleId, categorySlug));
    setPage(1);
  }, [storageKey, articleId, categorySlug]);

  const saveComments = (updated: CommentItem[]) => {
    setComments(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newComment.trim();
    if (!trimmed) return;

    const item: CommentItem = {
      id: `c-${Date.now()}`,
      author: 'Anda (Pembaca Berita Kini)',
      avatar: FIGMA_ASSETS.avatarCurrentUser,
      timestamp: formatCurrentTimestamp(),
      content: trimmed,
      replies: [],
    };
    const updated = [item, ...comments];
    saveComments(updated);
    setNewComment('');
    setPage(1);
  };

  const handleAddReply = (e: FormEvent, commentId: string) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;

    const updated = comments.map((c) => {
      if (c.id !== commentId) return c;
      return {
        ...c,
        replies: [
          ...c.replies,
          {
            id: `r-${Date.now()}`,
            author: 'Anda (Pembaca Berita Kini)',
            avatar: FIGMA_ASSETS.avatarCurrentUser,
            timestamp: formatCurrentTimestamp(),
            content: trimmed,
          },
        ],
      };
    });

    saveComments(updated);
    setReplyText('');
    setReplyingToId(null);
  };

  const totalPages = Math.max(1, Math.ceil(comments.length / itemsPerPage));
  const paginatedComments = comments.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );
  const totalCommentCount = comments.reduce(
    (acc, item) => acc + 1 + item.replies.length,
    0
  );

  return (
    <section aria-label="Komentar" className="flex w-full flex-col gap-[24px]">
      {/* Header */}
      <div className="flex items-center gap-[16px] py-[12px]">
        <div className="h-[34px] w-[4px] shrink-0 rounded-[200px] bg-[#0090ff]" />
        <h2 className="font-nunito text-[24px] font-bold leading-[1.4] text-black">
          Komentar
        </h2>
      </div>

      <div className="flex w-full flex-col gap-[16px]">
        {/* Comment Input Form matching Figma */}
        <form
          onSubmit={handleAddComment}
          className="flex w-full items-start gap-[16px] border-b border-[#e0e0e0] bg-white p-4 sm:p-[24px]"
        >
          <div className="h-[56px] w-[56px] shrink-0 overflow-hidden rounded-[8px] bg-[#e0e0e0]">
            <img
              src={FIGMA_ASSETS.avatarCurrentUser}
              alt="Avatar pengguna"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col items-start gap-[6px]">
            <div className="flex w-full flex-col gap-[6px]">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value.slice(0, 50))}
                maxLength={50}
                placeholder="Apa yang ingin anda tanyakan?"
                className="h-[166px] w-full resize-none rounded-[8px] border border-[#e0e0e0] bg-white px-[16px] py-[12px] font-inter text-[16px] font-normal leading-[26px] text-[#333333] placeholder:text-[#bdbdbd] focus:border-[#0090ff] focus:outline-none"
              />
              <div className="flex w-full justify-end">
                <span className="font-inter text-[12px] font-normal leading-[20px] text-[#526071]">
                  {newComment.length}/50
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={!newComment.trim()}
              className="cursor-pointer rounded-[8px] bg-[#0090ff] px-[20px] py-[14px] font-inter text-[16px] font-medium leading-[24px] text-white transition-colors hover:bg-[#0077d6] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Kirim
            </button>
          </div>
        </form>

        {/* Comments List */}
        {paginatedComments.map((comment) => (
          <div
            key={comment.id}
            className="flex w-full flex-col gap-[16px] border-b border-[#e0e0e0] bg-white p-4 sm:p-[24px]"
          >
            {/* Top-level Comment */}
            <div className="flex w-full items-start gap-[16px]">
              <div className="h-[56px] w-[56px] shrink-0 overflow-hidden rounded-[8px] bg-[#e0e0e0]">
                <img
                  src={comment.avatar}
                  alt={comment.author}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-start gap-[12px]">
                <div className="flex flex-wrap items-center gap-[12px]">
                  <span className="font-inter text-[14px] font-medium leading-[24px] text-[#526071]">
                    {comment.author.trim()}
                  </span>
                  <img
                    src={FIGMA_ASSETS.dotComment}
                    alt=""
                    className="block max-w-none shrink-0"
                  />
                  <span className="font-inter text-[14px] font-normal leading-[24px] text-[#959ea9]">
                    {comment.timestamp}
                  </span>
                </div>

                <p className="font-inter text-[16px] font-normal leading-[26px] text-[#333333]">
                  {comment.content}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setReplyingToId((prev) => (prev === comment.id ? null : comment.id))
                  }
                  className="cursor-pointer rounded-[8px] px-[2px] py-[4px] font-inter text-[16px] font-medium leading-[24px] text-[#0090ff] hover:underline"
                >
                  Balas
                </button>

                {replyingToId === comment.id && (
                  <form
                    onSubmit={(e) => handleAddReply(e, comment.id)}
                    className="mt-1 flex w-full flex-col gap-2 sm:flex-row"
                  >
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Tulis balasan komentar..."
                      className="min-w-0 flex-1 rounded-[8px] border border-[#e0e0e0] px-3.5 py-2 font-inter text-[14px] text-[#333333] focus:border-[#0090ff] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cursor-pointer rounded-[8px] bg-[#0090ff] px-4 py-2 font-inter text-[14px] font-medium text-white hover:bg-[#0077d6]"
                    >
                      Kirim Balasan
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Nested Replies (Sub - List) matching Figma pl-[72px] */}
            {comment.replies.map((reply) => (
              <div
                key={reply.id}
                className="flex w-full items-start gap-[16px] pl-8 sm:pl-[72px]"
              >
                <div className="h-[56px] w-[56px] shrink-0 overflow-hidden rounded-[8px] bg-[#e0e0e0]">
                  <img
                    src={reply.avatar}
                    alt={reply.author}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col items-start gap-[12px]">
                  <div className="flex flex-wrap items-center gap-[12px]">
                    <span className="font-inter text-[14px] font-medium leading-[24px] text-[#526071]">
                      {reply.author.trim()}
                    </span>
                    <img
                      src={FIGMA_ASSETS.dotComment}
                      alt=""
                      className="block max-w-none shrink-0"
                    />
                    <span className="font-inter text-[14px] font-normal leading-[24px] text-[#959ea9]">
                      {reply.timestamp}
                    </span>
                  </div>

                  <p className="font-inter text-[16px] font-normal leading-[26px] text-[#333333]">
                    {reply.content}
                  </p>

                  <button
                    type="button"
                    onClick={() => setReplyingToId(comment.id)}
                    className="cursor-pointer rounded-[8px] px-[2px] py-[4px] font-inter text-[16px] font-medium leading-[24px] text-[#0090ff] hover:underline"
                  >
                    Balas
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Comment Pagination matching Figma Detail Berita */}
        <div className="flex min-h-[68px] w-full flex-wrap items-center justify-between gap-4 bg-white px-[16px] py-[16px]">
          <div className="flex items-center gap-[16px]">
            <span className="font-inter text-[16px] font-normal leading-[26px] text-[#333333]">
              Item per page
            </span>
            <label className="relative inline-flex items-center gap-[8px] border-b border-[#e0e0e0] pb-0.5">
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Item per page"
                className="cursor-pointer appearance-none bg-transparent pr-6 font-inter text-[16px] font-normal leading-[26px] text-[#333333] focus:outline-none"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
              </select>
              <span className="pointer-events-none absolute right-0 rotate-180">
                <img
                  src={FIGMA_ASSETS.entypoChevronUp}
                  alt=""
                  className="block max-w-none"
                />
              </span>
            </label>
            <span className="font-inter text-[16px] font-normal leading-[26px] text-[#333333]">
              of {totalCommentCount}
            </span>
          </div>

          <div className="flex items-center gap-[12px]">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Halaman komentar sebelumnya"
              className="cursor-pointer p-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <img
                src={FIGMA_ASSETS.commentChevronLeft}
                alt=""
                className="block max-w-none shrink-0"
              />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`cursor-pointer px-[14px] py-[8px] font-inter text-[16px] font-normal leading-[26px] ${
                  page === num
                    ? 'font-medium text-[#0090ff]'
                    : 'text-[#526071] hover:text-[#0090ff]'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Halaman komentar berikutnya"
              className="cursor-pointer p-1.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <img
                src={FIGMA_ASSETS.commentChevronRight}
                alt=""
                className="block max-w-none shrink-0"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
