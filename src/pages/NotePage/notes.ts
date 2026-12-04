import type { Note } from "../../types/note";

// 每篇筆記使用自己的 Notion 連結；標籤可寫成「#後端」。
export const notes: readonly Note[] = [
    {
        categoryImage: 'docker',
        title: 'I. Docker簡介與基礎應用',
        hashTags: ['#容器化與部署', '#Docker'],
        summary: '這篇筆記介紹了Docker的基本概念與應用方法。',
        link: 'https://cuddly-baron-1e5.notion.site/Docker-387b4b83d16680888d89ef42be160878'
    },
    {
        categoryImage: 'docker',
        title: 'II Docker 與 PostgreSQL',
        hashTags: ['#容器化與部署', '#Docker', '#PostgreSQL'],
        summary: '如何使用Docker部署PostgreSQL，並進入容器操作資料庫',
        link:'https://cuddly-baron-1e5.notion.site/II-Docker-PostgreSQL-41eb4b83d16680d2bc67db054778edb0'
    },
    {
        categoryImage: 'agent',
        title: 'I. 淺談Agent概念',
        hashTags: ['#Agent'],
        summary: '介紹Token, Context, MCP與降低Token的工具。',
        link: 'https://cuddly-baron-1e5.notion.site/I-Agent-421b4b83d166805e9119eaf0e4ca2a9e'
    },
    {
        categoryImage: 'agent',
        title: 'II. 淺談Agent設定資料夾定義',
        hashTags: ['#Agent'],
        summary: '不同工具的代理人資料夾架構與代理人資料夾定義說明',
        link:'https://cuddly-baron-1e5.notion.site/II-Agent-422b4b83d166806a905de61d9dda03f9'
    },
    {
        categoryImage: 'agent',
        title: 'III-I. Mail Category Agent',
        hashTags: ['#Agent'],
        summary: '透過Gmail MCP，客製化一個協助將郵件進行標籤分類的代理人',
        link:'https://cuddly-baron-1e5.notion.site/III-I-Mail-Category-Agent-428b4b83d16680a2a607f10ad4fcd617'
    },
    {
        categoryImage: 'agent',
        title: 'III-II. Mail Category Skill',
        hashTags: ['#Agent'],
        summary: '與 Mail Category Agent功能相同，只是特別將分類方法變成技能，方便在不同代理人中重複使用',
        link:'https://cuddly-baron-1e5.notion.site/III-II-Mail-Category-Skill-428b4b83d16680cb8adde149c70c51ac'
    }
];
