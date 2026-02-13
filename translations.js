const translations = {
    en: {
        // Navbar & Global
        nav_home: "Home",
        nav_profile: "Profile",
        nav_logout: "Logout",
        label_dashboard: "Dashboard",
        app_name: "GYM HEALTH",

        // Login / Signup
        login_title: "GYM HEALTH LOGIN",
        login_subtitle: "Access your personalized workout plans and track your progress.",
        signup_title: "CREATE ACCOUNT",
        signup_subtitle: "Join the community and start your transformation today.",
        label_email: "Email*",
        label_password: "Password*",
        label_fullname: "Full Name*",
        btn_login: "LOG IN",
        btn_signup: "CREATE ACCOUNT",
        link_forgot_password: "Forgot Password?",
        txt_no_account: "Don't have an account?",
        txt_have_account: "Already have an account?",
        link_join_now: "Join Now",
        link_login: "Log In",

        // Home
        home_hero_title: "UNLEASH YOUR POTENTIAL",
        home_hero_subtitle: "Track, Analyze, Improve.",
        card_profile_title: "Your Profile",
        card_profile_desc: "View your personal stats, consistency streak, and manage your account details.",
        btn_view_profile: "VIEW PROFILE",
        card_calc_title: "Health Calculator",
        card_calc_desc: "Calculate BMI, BMR, TDEE and get personalized nutrition advice.",
        btn_open_calc: "OPEN CALCULATOR",
        card_log_title: "Workout Log",
        card_log_desc: "Track your daily exercises, food intake, and energy balance.",
        btn_view_log: "VIEW LOG",
        card_moments_title: "Moments",
        card_moments_desc: "Share your workout photos and lifestyle updates with the community.",
        btn_view_moments: "Open Moments",
        
        // Fitness AI
        card_ai_title: "Fitness AI",
        card_ai_desc: "Ask questions about workouts, nutrition, and get personalized fitness advice.",
        btn_ask_ai: "Ask AI",
        ai_title: "Fitness AI Assistant",
        ai_welcome: "Hi! I'm your Fitness AI assistant. Ask me anything about workouts, nutrition, exercises, or fitness tips!",
        ai_placeholder: "Ask about fitness...",

        // Calculator
        calc_title: "HEALTH CALCULATOR",
        label_gender: "GENDER",
        option_male: "Male",
        option_female: "Female",
        label_age: "AGE",
        label_height: "HEIGHT (CM)",
        label_weight: "WEIGHT (KG)",
        label_activity: "ACTIVITY LEVEL",
        activity_sedentary: "Sedentary (little or no exercise)",
        activity_light: "Lightly active (light exercise 1-3 days/week)",
        activity_moderate: "Moderately active (moderate exercise 3-5 days/week)",
        activity_very: "Very active (hard exercise 6-7 days/week)",
        activity_super: "Super active (very hard exercise, physical job)",
        label_goal_physique: "WHAT IS YOUR GOAL PHYSIQUE?",
        goal_cut_option: "Lean & Defined (Lose Fat)",
        goal_bulk_option: "Muscular & Big (Build Muscle)",
        goal_maintain_option: "Athletic & Healthy (Maintain)",
        btn_calculate: "CALCULATE",
        result_bmi_category: "BMI Category",
        result_bmr: "Basal Metabolic Rate (BMR)",
        result_tdee: "Total Daily Energy Expenditure",
        plan_title: "YOUR PERSONALIZED PLAN",
        plan_target_cals: "Target Daily Calories",
        plan_advice: "Training & Nutrition Advice",

        // Workout Log
        log_title: "WORKOUT TRACKER",
        sec_energy_balance: "DAILY ENERGY BALANCE",
        label_energy_gain: "Energy Gain (Food)",
        label_energy_lost: "Energy Lost (Workouts)",
        label_net_cals: "Net Calories",
        label_protein: "PROTEIN",
        sec_add_food: "ADD FOOD (ENERGY GAIN)",
        sec_todays_meals: "TODAY'S MEALS",
        sec_add_exercise: "ADD EXERCISE",
        sec_todays_exercises: "TODAY'S EXERCISES",
        type_weights: "Weights",
        type_running: "Running",
        type_swimming: "Swimming",
        type_other: "Other",
        label_food_name: "FOOD NAME",
        label_mass: "MASS (g)",
        btn_add_food: "ADD FOOD",
        label_ex_name: "EXERCISE NAME",
        placeholder_ex_name: "e.g., Bench Press",
        placeholder_weights: "e.g., Bench Press",
        placeholder_cardio: "e.g., Jogging",
        placeholder_swimming: "e.g., Freestyle Laps",
        placeholder_other: "e.g., Yoga / Stretching",
        label_sets: "SETS",
        label_reps: "REPS",
        label_weight_plain: "Weight (kg)",
        label_duration: "Duration (min)",
        label_distance: "Distance (km)",
        label_calories_burned: "Calories Burned",
        btn_add_exercise: "ADD EXERCISE",
        msg_no_food: "No food logged yet today.",
        msg_no_exercise: "No exercises logged yet today. Let's get to work!",

        // Profile
        btn_change_photo: "Change Photo",
        title_personal_info: "Personal Information",
        label_phone: "Phone:",
        label_gender_plain: "Gender:",
        label_birthday: "Birthday:",
        label_age_plain: "Age:",
        label_height_plain: "Height:",
        label_weight_plain: "Weight:",
        label_goal: "Fitness Goal:",
        label_member_since: "Member Since:",
        title_summary: "Today's Summary",
        stat_net_cals: "Net Calories",
        stat_protein: "Protein",
        stat_workouts: "Workouts",
        title_consistency: "Consistency",
        stat_streak: "Day Streak",
        btn_edit: "Edit Profile",
        btn_save: "Save Changes",
        btn_cancel: "Cancel",

        // Moments
        moment_placeholder: "What's on your mind?",
        moment_add_media: "Add Photo/Video",
        moment_create_post: "Create Post",
        moment_btn_post: "Post",
        moment_likes: "likes",
        moment_comments: "comments",
        moment_btn_like: "Like",
        moment_btn_comment: "Comment",
        moment_comment_placeholder: "Write a comment...",

        // Admin
        admin_user_mgmt: "User Management",
        admin_welcome: "Welcome, Admin",
        admin_total_users: "Total Users",
        admin_active_today: "Active Today",
        admin_btn_export: "Export Database",
        admin_btn_import: "Import Database",
        admin_registered_users: "Registered Users",
        admin_th_name: "Name",
        admin_th_email: "Email",
        admin_th_country: "Country",
        admin_th_join_date: "Join Date",
        admin_th_status: "Status",
        admin_th_actions: "Actions",
        admin_btn_activity: "Activity",
        admin_btn_edit: "Edit",
        admin_btn_delete: "Delete",
        admin_status_online: "Online",
        admin_status_offline: "Offline",
        admin_modal_edit_title: "Edit User Profile",
        admin_modal_activity_title: "Recent Activity",

        // Calculator Advice Extra
        label_rest_calories: "Calories burned at rest",
        label_maintenance_calories: "Daily calories to maintain weight",
        label_target_cals: "Target Calories",
        label_caloric_deficit: "Caloric Deficit",
        label_caloric_surplus: "Caloric Surplus",
        label_training: "Training",
        label_advice_nutrition: "Nutrition",
        label_maintenance: "Maintenance",
        goal_cut_title: "GOAL: LEAN & DEFINED",
        goal_bulk_title: "GOAL: MUSCULAR & BIG",
        goal_maintain_title: "GOAL: ATHLETIC & HEALTHY",
        cat_underweight: "Underweight",
        cat_normal: "Normal Weight",
        cat_overweight: "Overweight",
        cat_obese: "Obese",
        advice_cut_deficit: "Note that we've subtracted 500 calories from your TDEE to help you lose fat.",
        advice_cut_training: "Focus on high-intensity interval training (HIIT) combined with moderate resistance training.",
        advice_cut_nutrition: "Keep protein intake high (2g per kg of bodyweight) to preserve muscle mass while dieting.",
        advice_bulk_surplus: "We've added 300 calories to your TDEE to fuel muscle growth.",
        advice_bulk_training: "Lift heavy! Focus on compound movements (Squats, Deadlifts, Bench Press) and progressive overload.",
        advice_bulk_nutrition: "Ensure you get enough carbs for energy and sufficient protein for repair.",
        advice_maintain_desc: "Consuming these calories will help you maintain your current weight while improving performance.",
        advice_maintain_training: "A balanced mix of strength training and cardio for overall fitness.",
        advice_maintain_nutrition: "Focus on whole foods and consistency.",

        // Profile Extra
        btn_export: "Export Data",
        btn_import: "Import Data",
        option_select_goal: "Select Goal",
        goal_cut: "Cut (Lose Fat)",
        goal_bulk: "Bulk (Build Muscle)",
        goal_maintain: "Maintain",
        gender_male: "Male",
        gender_female: "Female",
        gender_other: "Other",
        status_not_set: "Not set",

        // Login Extra
        pw_must_contain: "Your password must contain:",
        pw_min_chars: "At least 10 characters",
        pw_combo: "At least 3 of the following:",
        pw_lower: "Lower case letters (a-z)",
        pw_upper: "Upper case letters (A-Z)",
        pw_number: "Numbers (0-9)",
        pw_special: "Special characters (e.g. !@#$%^&*)",
        txt_terms: "Tick here to receive emails about our products, apps, sales, exclusive content and more. See our ",
        link_privacy: "Privacy Policy",
        link_terms: "Terms of Use",
        msg_login_error: "Invalid email or password. Please try again.",

        // Common
        unit_kg: "kg",
        unit_cm: "cm",
        unit_kcal: "kcal",
        unit_g: "g"
    },
    zh: {
        // Navbar & Global
        nav_home: "首页",
        nav_profile: "个人资料",
        nav_logout: "登出",
        label_dashboard: "仪表盘",
        app_name: "健身健康",

        // Login / Signup
        login_title: "健身健康 登录",
        login_subtitle: "访问您的个性化训练计划并追踪进度。",
        signup_title: "创建账户",
        signup_subtitle: "加入社区，今天开始蜕变。",
        label_email: "电子邮箱",
        label_password: "密码",
        label_fullname: "全名",
        btn_login: "登 录",
        btn_signup: "创建账户",
        link_forgot_password: "忘记密码?",
        txt_no_account: "还没有账户?",
        txt_have_account: "已有账户?",
        link_join_now: "立即加入",
        link_login: "登 录",

        // Home
        home_hero_title: "释放你的潜能",
        home_hero_subtitle: "追踪，分析，提升。",
        card_profile_title: "个人资料",
        card_profile_desc: "查看个人数据，坚持天数，管理账户信息。",
        btn_view_profile: "查看资料",
        card_calc_title: "健康计算器",
        card_calc_desc: "计算 BMI, BMR, TDEE 并获取个性化营养建议。",
        btn_open_calc: "打开计算器",
        card_log_title: "运动日志",
        card_log_desc: "记录每日训练，饮食摄入和能量平衡。",
        btn_view_log: "查看日志",
        card_moments_title: "动态",
        card_moments_desc: "与社区分享您的健身照片和生活动态。",
        btn_view_moments: "打开动态",
        
        // Fitness AI
        card_ai_title: "健身AI",
        card_ai_desc: "询问关于健身、营养的问题，获取个性化的健身建议。",
        btn_ask_ai: "咨询AI",
        ai_title: "健身AI助手",
        ai_welcome: "你好！我是你的健身AI助手。有任何关于健身、营养、训练的问题都可以问我！",
        ai_placeholder: "输入健身问题...",

        // Calculator
        calc_title: "健康计算器",
        label_gender: "性别",
        option_male: "男性",
        option_female: "女性",
        label_age: "年龄",
        label_height: "身高 (CM)",
        label_weight: "体重 (KG)",
        label_activity: "活动水平",
        activity_sedentary: "久坐 (很少或不运动)",
        activity_light: "轻度活跃 (每周轻度运动1-3天)",
        activity_moderate: "中度活跃 (每周中度运动3-5天)",
        activity_very: "非常活跃 (每周高强度运动6-7天)",
        activity_super: "超级活跃 (高强度运动，体力工作)",
        label_goal_physique: "您的目标体型是什么?",
        goal_cut_option: "精瘦健美 (减脂)",
        goal_bulk_option: "肌肉发达 (增肌)",
        goal_maintain_option: "运动健康 (维持)",
        btn_calculate: "开始计算",
        result_bmi_category: "BMI 类别",
        result_bmr: "基础代谢率 (BMR)",
        result_tdee: "每日总热量消耗 (TDEE)",
        plan_title: "您的个性化计划",
        plan_target_cals: "目标每日热量",
        plan_advice: "训练与营养建议",

        // Workout Log
        log_title: "运动追踪器",
        sec_energy_balance: "每日能量平衡",
        label_energy_gain: "能量摄入 (食物)",
        label_energy_lost: "能量消耗 (运动)",
        label_net_cals: "净卡路里",
        label_protein: "蛋白质",
        sec_add_food: "添加食物 (能量摄入)",
        sec_todays_meals: "今日饮食",
        sec_add_exercise: "添加运动",
        sec_todays_exercises: "今日运动",
        type_weights: "力量训练",
        type_running: "跑步",
        type_swimming: "游泳",
        type_other: "其他",
        label_food_name: "食物名称",
        label_mass: "质量 (g)",
        btn_add_food: "添加食物",
        label_ex_name: "运动名称",
        placeholder_ex_name: "例如: 卧推",
        placeholder_weights: "例如: 卧推",
        placeholder_cardio: "例如: 慢跑",
        placeholder_swimming: "例如: 自由泳",
        placeholder_other: "例如: 瑜伽 / 拉伸",
        label_sets: "组数",
        label_reps: "次数",
        label_weight_plain: "重量 (kg)",
        label_duration: "时长 (分钟)",
        label_distance: "距离 (公里)",
        label_calories_burned: "消耗卡路里",
        btn_add_exercise: "添加运动",
        msg_no_food: "今日暂无饮食记录。",
        msg_no_exercise: "今日暂无运动记录。开始练起来吧！",

        // Profile
        btn_change_photo: "更换头像",
        title_personal_info: "个人信息",
        label_phone: "电话号码:",
        label_gender_plain: "性别:",
        label_birthday: "生日:",
        label_age_plain: "年龄:",
        label_height_plain: "身高:",
        label_weight_plain: "体重:",
        label_goal: "健身目标:",
        label_member_since: "注册时间:",
        title_summary: "今日数据",
        stat_net_cals: "净卡路里",
        stat_protein: "蛋白质",
        stat_workouts: "运动次数",
        title_consistency: "坚持记录",
        stat_streak: "连续打卡天数",
        btn_edit: "编辑资料",
        btn_save: "保存修改",
        btn_cancel: "取消",

        // Moments
        moment_placeholder: "你在想什么？",
        moment_add_media: "添加照片/视频",
        moment_create_post: "创建动态",
        moment_btn_post: "发布",
        moment_likes: "次赞",
        moment_comments: "条评论",
        moment_btn_like: "赞",
        moment_btn_comment: "评论",
        moment_comment_placeholder: "写下你的评论...",

        // Admin
        admin_user_mgmt: "用户管理",
        admin_welcome: "欢迎，管理员",
        admin_total_users: "总用户数",
        admin_active_today: "今日活跃",
        admin_btn_export: "导出数据库",
        admin_btn_import: "导入数据库",
        admin_registered_users: "已注册用户",
        admin_th_name: "姓名",
        admin_th_email: "邮箱",
        admin_th_country: "国家",
        admin_th_join_date: "加入日期",
        admin_th_status: "状态",
        admin_th_actions: "操作",
        admin_btn_activity: "活动",
        admin_btn_edit: "编辑",
        admin_btn_delete: "删除",
        admin_status_online: "在线",
        admin_status_offline: "离线",
        admin_modal_edit_title: "编辑用户资料",
        admin_modal_activity_title: "近期活动",

        // Calculator Advice Extra
        label_rest_calories: "静息时消耗的能量",
        label_maintenance_calories: "维持体重的每日能量消耗",
        label_target_cals: "目标热量",
        label_caloric_deficit: "热量缺口",
        label_caloric_surplus: "热量盈余",
        label_training: "训练建议",
        label_advice_nutrition: "营养建议",
        label_maintenance: "体重维持",
        goal_cut_title: "目标：减脂与修身",
        goal_bulk_title: "目标：增肌与壮实",
        goal_maintain_title: "目标：运动与健康",
        cat_underweight: "体重过轻",
        cat_normal: "正常体重",
        cat_overweight: "超重",
        cat_obese: "肥胖",
        advice_cut_deficit: "我们从您的 TDEE 中减去了 500 卡路里，以帮助您减少体脂。",
        advice_cut_training: "专注于高强度间歇训练 (HIIT) 并结合中等强度的阻力训练。",
        advice_cut_nutrition: "保持高蛋白摄入（每公斤体重 2 克），以便在减脂时保留肌肉。 ",
        advice_bulk_surplus: "我们在您的 TDEE 中增加了 300 卡路里，以促进肌肉增长。",
        advice_bulk_training: "大重量训练！专注于复合动作（深蹲、硬拉、卧推）和渐进负荷。",
        advice_bulk_nutrition: "确保摄入足够的碳水化合物以提供能量，并摄入充足的蛋白质进行肌肉修复。",
        advice_maintain_desc: "摄入这些卡路里将帮助您在提高运动表现的同时维持当前体重。",
        advice_maintain_training: "力量训练和有氧运动的均衡结合，以维持整体健康。",
        advice_maintain_nutrition: "专注于完整食物摄入和长期坚持。",


        // Profile Extra
        btn_export: "导出数据",
        btn_import: "导入数据",
        option_select_goal: "选择目标",
        goal_cut: "减脂 (减重)",
        goal_bulk: "增肌 (增加肌肉)",
        goal_maintain: "维持体重",
        gender_male: "男",
        gender_female: "女",
        gender_other: "其他",
        status_not_set: "未设置",

        // Login Extra
        pw_must_contain: "您的密码必须包含：",
        pw_min_chars: "至少 10 个字符",
        pw_combo: "包含以下至少 3 项：",
        pw_lower: "小写字母 (a-z)",
        pw_upper: "大写字母 (A-Z)",
        pw_number: "数字 (0-9)",
        pw_special: "特殊字符 (如 !@#$%^&*)",
        txt_terms: "勾选以接收有关我们产品、应用、销售、独家内容等邮件。查看我们的 ",
        link_privacy: "隐私政策",
        link_terms: "使用条款",
        msg_login_error: "邮箱或密码错误，请重试。",

        // Common
        unit_kg: "公斤",
        unit_cm: "厘米",
        unit_kcal: "千卡",
        unit_g: "克"
    }
};

function changeLanguage(lang) {
    localStorage.setItem('appLanguage', lang);
    applyLanguage(lang);

    // Sync selector if it exists
    const selector = document.getElementById('languageSelect');
    if (selector) {
        selector.value = lang;
    }
}

function applyLanguage(lang) {
    if (!lang) lang = localStorage.getItem('appLanguage') || 'en';
    const t = translations[lang] || translations['en'];

    // Update all elements with data-lang attribute
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (t[key]) {
            el.textContent = t[key];
        }
    });

    // Update placeholders
    updatePlaceholders(lang);
}

function updatePlaceholders(lang) {
    const isZh = lang === 'zh';

    // Helper to set placeholder safely
    const setPh = (id, enPh, zhPh) => {
        const el = document.getElementById(id);
        if (el) el.placeholder = isZh ? zhPh : enPh;
    };

    // Login/Signup
    setPh('loginEmail', 'Email address*', '邮箱地址*');
    setPh('loginPassword', 'Password*', '密码*');
    setPh('signupName', 'Full Name*', '全名*');
    setPh('signupEmail', 'Email address*', '邮箱地址*');
    setPh('signupPassword', 'Password (min 10 chars)*', '密码 (至少10位)*');
    setPh('signupConfirmPassword', 'Confirm Password*', '确认密码*');

    // Calculator & Profile Inputs
    setPh('age', '25', '25');
    setPh('height', '180', '180');
    setPh('weight', '75', '75');
    setPh('editName', 'Enter name', '输入姓名');
    setPh('editEmail', 'Enter email address', '输入电子邮箱');

    // Workout Log
    setPh('foodName', 'e.g. Chicken Rice', '例如：鸡肉饭');
    setPh('exName', 'e.g. Bench Press', '例如：卧推');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('appLanguage') || 'en';
    applyLanguage(savedLang);

    const selector = document.getElementById('languageSelect');
    if (selector) {
        selector.value = savedLang;
    }
});
