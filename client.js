/**
 * DeepSeek product switch — Client half.
 *
 * One shell, two products: the DSH titlebar and left sidebar stay in place;
 * the whale + chevron product button lives in the sidebar brand for both
 * modes. The chat side is the real chat.deepseek.com page leased into the
 * content column, so the switch feels like changing the product, not opening
 * a second application.
 */
window.__ModuleLoader__.load({
  id: 'dsh-deepseek-chat-switch',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const {
      useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore,
    } = React;
    const h = React.createElement;

    const MARK_SVG = "<svg width=\"24\" height=\"17.6580310880829\" viewBox=\"0 0 23.16 17.04\" fill=\"none\" aria-hidden=\"true\"><path d=\"M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z\" fill=\"currentColor\"></path></svg>";
    const WORDMARK_SVG = "<svg width=\"156\" height=\"24\" viewBox=\"26 0 156 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M68.416 18.2447H67.0501V16.1272H68.416C69.2619 16.1272 70.1166 15.9163 70.6671 15.3304C71.2181 14.7444 71.426 13.8455 71.426 12.9471C71.426 12.0487 71.2268 11.1498 70.6671 10.5643C70.1083 9.97831 69.2619 9.76744 68.416 9.76744C67.5701 9.76744 66.7154 9.97831 66.1639 10.5643C65.6129 11.1503 65.4049 12.0487 65.4049 12.9471V21.6435H63.009V7.6582H65.4049V8.54883H65.8442C65.8918 8.49393 65.9394 8.44728 65.9875 8.40064C66.5871 7.85353 67.5049 7.6582 68.4072 7.6582C69.8212 7.6582 71.2341 8.00998 72.1607 8.98662C73.0868 9.96325 73.4143 11.4632 73.4143 12.9558C73.4143 14.4485 73.0785 15.9406 72.1607 16.925C71.2424 17.9094 69.8212 18.2457 68.416 18.2457V18.2447Z\" fill=\"currentColor\"></path><path d=\"M31.9551 8.03497H33.3204V10.1525H31.9551C31.1087 10.1525 30.2545 10.3633 29.7035 10.9493C29.1525 11.5353 28.945 12.4342 28.945 13.3326C28.945 14.231 29.1447 15.1294 29.7035 15.7154C30.2623 16.3014 31.1087 16.5122 31.9551 16.5122C32.8015 16.5122 33.6562 16.3014 34.2072 15.7154C34.7582 15.1294 34.9657 14.231 34.9657 13.3326V4.62842H37.3611V18.6219H34.9657V17.7313H34.5264C34.4783 17.7857 34.4307 17.8329 34.3826 17.8795C33.7835 18.4261 32.8652 18.6219 31.9629 18.6219C30.5494 18.6219 29.136 18.2707 28.2099 17.294C27.2838 16.3174 26.9563 14.817 26.9563 13.3248C26.9563 11.8327 27.2916 10.34 28.2099 9.35561C29.136 8.37898 30.5494 8.03497 31.9551 8.03497Z\" fill=\"currentColor\"></path><path d=\"M49.3786 13.1431V13.9948H42.9984V12.2996H47.2305C47.1348 11.6825 46.9113 11.1043 46.5119 10.682C45.9371 10.0727 45.0503 9.85409 44.1723 9.85409C43.2943 9.85409 42.4076 10.0727 41.8328 10.682C41.258 11.2913 41.05 12.2213 41.05 13.1435C41.05 14.0658 41.2575 15.003 41.8328 15.6046C42.4076 16.2061 43.2939 16.433 44.1723 16.433C45.0508 16.433 45.9371 16.2143 46.5119 15.6046C46.5916 15.5186 46.6635 15.4248 46.7354 15.331H49.0992C48.8918 16.0657 48.5643 16.7299 48.0691 17.2454C47.111 18.2531 45.6339 18.6205 44.1723 18.6205C42.7108 18.6205 41.2337 18.2609 40.2755 17.2454C39.3174 16.2299 38.9661 14.6828 38.9661 13.1435C38.9661 11.6043 39.3096 10.0494 40.2755 9.04168C41.242 8.03396 42.7108 7.66663 44.1723 7.66663C45.6339 7.66663 47.111 8.02618 48.0691 9.04168C49.0351 10.0572 49.3786 11.6043 49.3786 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M61.4045 13.1431V13.9948H55.0243V12.2996H59.2564C59.1602 11.6825 58.9372 11.1043 58.5378 10.682C57.963 10.0727 57.0762 9.85409 56.1982 9.85409C55.3202 9.85409 54.4335 10.0727 53.8587 10.682C53.2839 11.2913 53.0759 12.2213 53.0759 13.1435C53.0759 14.0658 53.2834 15.003 53.8587 15.6046C54.4335 16.2061 55.3202 16.433 56.1982 16.433C57.0762 16.433 57.963 16.2143 58.5378 15.6046C58.6179 15.5186 58.6894 15.4248 58.7608 15.331H61.1251C60.9171 16.0657 60.5897 16.7299 60.0945 17.2454C59.1364 18.2531 57.6593 18.6205 56.1982 18.6205C54.7372 18.6205 53.2596 18.2609 52.3014 17.2454C51.3432 16.2299 50.9919 14.6828 50.9919 13.1435C50.9919 11.6043 51.3355 10.0494 52.3014 9.04168C53.2678 8.03396 54.7367 7.66663 56.1982 7.66663C57.6598 7.66663 59.1364 8.02618 60.0945 9.04168C61.061 10.0572 61.4045 11.6043 61.4045 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M80.242 18.6214C81.7035 18.6214 83.1801 18.4105 84.1383 17.809C85.0965 17.2075 85.4482 16.2931 85.4482 15.3869C85.4482 14.4807 85.1042 13.5585 84.1383 12.9647C83.1801 12.371 81.703 12.1518 80.242 12.1518C79.6186 12.1518 79.0438 12.0658 78.6366 11.8394C78.2294 11.6047 78.0778 11.2534 78.0778 10.9017C78.0778 10.5499 78.2216 10.1908 78.6366 9.9639C79.0438 9.72921 79.6749 9.65147 80.2973 9.65147C80.9198 9.65147 81.5509 9.73747 81.9591 9.9639C82.3663 10.1986 82.5179 10.5499 82.5179 10.9017H84.9531C84.9531 9.99499 84.6421 9.07327 83.7719 8.47951C82.9017 7.88576 81.5679 7.66663 80.2424 7.66663C78.9169 7.66663 77.5837 7.8775 76.713 8.47951C75.8427 9.08104 75.5308 9.99499 75.5308 10.9017C75.5308 11.8083 75.8423 12.73 76.713 13.3238C77.5832 13.9176 78.9165 14.1367 80.2424 14.1367C80.929 14.1367 81.688 14.2227 82.1428 14.4491C82.5985 14.676 82.7579 15.0351 82.7579 15.3869C82.7579 15.7387 82.5985 16.0977 82.1428 16.3246C81.688 16.5511 80.9931 16.6371 80.3066 16.6371C79.62 16.6371 78.9169 16.5511 78.4694 16.3246C78.0224 16.0982 77.8543 15.7387 77.8543 15.3869H75.0435C75.0435 16.2935 75.3865 17.2153 76.3534 17.809C77.3194 18.4028 78.7809 18.6214 80.2424 18.6214H80.242Z\" fill=\"currentColor\"></path><path d=\"M97.4733 13.1431V13.9948H91.0932V12.2996H95.3252C95.23 11.6825 95.006 11.1043 94.6071 10.682C94.0313 10.0727 93.1456 9.85409 92.2666 9.85409C91.3876 9.85409 90.5018 10.0727 89.927 10.682C89.3522 11.2913 89.1452 12.2213 89.1452 13.1435C89.1452 14.0658 89.3522 15.003 89.927 15.6046C90.5018 16.2061 91.3886 16.433 92.2666 16.433C93.1446 16.433 94.0313 16.2143 94.6071 15.6046C94.6863 15.5186 94.7587 15.4248 94.8301 15.331H97.1935C96.9855 16.0657 96.6585 16.7299 96.1639 17.2454C95.2057 18.2531 93.7281 18.6205 92.2666 18.6205C90.805 18.6205 89.3284 18.2609 88.3703 17.2454C87.4121 16.2299 87.0613 14.6828 87.0613 13.1435C87.0613 11.6043 87.4043 10.0494 88.3703 9.04168C89.3367 8.03396 90.806 7.66663 92.2666 7.66663C93.7272 7.66663 95.2057 8.02618 96.1639 9.04168C97.1298 10.0572 97.4729 11.6043 97.4729 13.1435L97.4733 13.1431Z\" fill=\"currentColor\"></path><path d=\"M109.499 13.1431V13.9948H103.119V12.2996H107.351C107.256 11.6825 107.032 11.1043 106.632 10.682C106.057 10.0727 105.172 9.85409 104.293 9.85409C103.414 9.85409 102.528 10.0727 101.953 10.682C101.378 11.2913 101.17 12.2213 101.17 13.1435C101.17 14.0658 101.378 15.003 101.953 15.6046C102.528 16.2061 103.415 16.433 104.293 16.433C105.171 16.433 106.057 16.2143 106.632 15.6046C106.712 15.5186 106.784 15.4248 106.856 15.331H109.22C109.012 16.0657 108.685 16.7299 108.19 17.2454C107.231 18.2531 105.754 18.6205 104.293 18.6205C102.831 18.6205 101.355 18.2609 100.396 17.2454C99.4382 16.2299 99.0864 14.6828 99.0864 13.1435C99.0864 11.6043 99.4295 10.0494 100.396 9.04168C101.362 8.03396 102.832 7.66663 104.293 7.66663C105.754 7.66663 107.231 8.02618 108.19 9.04168C109.156 10.0572 109.499 11.6043 109.499 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M113.5 4.62817H111.104V18.6217H113.5V4.62817Z\" fill=\"currentColor\"></path><path d=\"M117.589 12.8154L121.517 18.6208H118.554L114.625 12.8154L118.554 8.15088H121.517L117.589 12.8154Z\" fill=\"currentColor\"></path><g clip-path=\"url(#dsh-wordmark-whale-clip)\"><path d=\"M23.0584 4.95203C22.8129 4.83203 22.7074 5.06103 22.5639 5.17704C22.5149 5.21454 22.4734 5.26354 22.4319 5.30854C22.0734 5.69155 21.6543 5.94306 21.1073 5.91306C20.3073 5.86806 19.6243 6.11957 19.0203 6.73158C18.8918 5.97706 18.4652 5.52655 17.8162 5.23754C17.4767 5.08753 17.1332 4.93703 16.8952 4.61052C16.7292 4.37801 16.6837 4.11901 16.6007 3.8635C16.5477 3.70949 16.4952 3.55199 16.3177 3.52549C16.1252 3.49549 16.0497 3.65699 15.9742 3.792C15.6722 4.34401 15.5552 4.95203 15.5667 5.56805C15.5932 6.95359 16.1782 8.05712 17.3407 8.84215C17.4727 8.93215 17.5067 9.02215 17.4652 9.15366C17.3857 9.42416 17.2917 9.68667 17.2087 9.95718C17.1557 10.1297 17.0767 10.1677 16.8917 10.0922C16.2537 9.82568 15.7027 9.43117 15.2156 8.95465C14.3891 8.15513 13.6416 7.2726 12.7096 6.58158C12.4906 6.42007 12.2716 6.27007 12.045 6.12707C11.094 5.20354 12.1696 4.44502 12.4186 4.35501C12.6791 4.26101 12.5091 3.938 11.6675 3.942C10.826 3.9455 10.056 4.22751 9.07446 4.60302C8.93096 4.65952 8.77995 4.70052 8.62545 4.73452C7.73492 4.56552 6.80989 4.52802 5.84386 4.63702C4.02481 4.83953 2.57177 5.69955 1.50373 7.1676C0.220694 8.93215 -0.0813148 10.9372 0.288196 13.0283C0.676708 15.2323 1.80174 17.0569 3.53029 18.4834C5.32285 19.9625 7.38741 20.6875 9.74298 20.5485C11.1735 20.466 12.7661 20.2745 14.5626 18.7539C15.0156 18.9795 15.4912 19.0695 16.2797 19.137C16.8872 19.1935 17.4722 19.107 17.9252 19.013C18.6347 18.8629 18.5857 18.2059 18.3292 18.0854C16.2497 17.1169 16.7062 17.5109 16.2912 17.1919C17.3477 15.9419 18.9618 13.7198 19.4598 10.6942C19.5088 10.3602 19.5713 9.88968 19.5638 9.61917C19.5598 9.45417 19.5978 9.39016 19.7863 9.37116C20.3073 9.31116 20.8128 9.16866 21.2773 8.91315C22.6249 8.17713 23.1684 6.96809 23.2964 5.51905C23.3154 5.29754 23.2924 5.06853 23.0584 4.95203ZM11.3165 17.9954C9.30097 16.4109 8.32344 15.8894 7.91992 15.9119C7.54241 15.9344 7.61042 16.3664 7.69342 16.6479C7.78042 16.9259 7.89342 17.1174 8.05193 17.3614C8.16143 17.5229 8.23694 17.7629 7.94243 17.9434C7.29341 18.3449 6.16487 17.8084 6.11187 17.7819C4.79833 17.0084 3.7003 15.9874 2.92628 14.5908C2.17875 13.2468 1.74474 11.8047 1.67324 10.2657C1.65424 9.89418 1.76374 9.76267 2.13375 9.69517C2.62077 9.60517 3.12278 9.58617 3.6093 9.65767C5.66636 9.95818 7.41741 10.8777 8.88545 12.3348C9.72348 13.1643 10.3575 14.1558 11.0105 15.1243C11.705 16.1529 12.4521 17.1329 13.4036 17.9364C13.7396 18.2179 14.0076 18.4319 14.2641 18.5899C13.4906 18.6764 12.1996 18.6949 11.3165 17.9964V17.9954ZM12.2826 11.7817C12.2826 11.6167 12.4146 11.4852 12.5806 11.4852C12.6181 11.4852 12.6521 11.4927 12.6826 11.5037C12.7241 11.5187 12.7621 11.5412 12.7921 11.5752C12.8451 11.6277 12.8751 11.7027 12.8751 11.7817C12.8751 11.9467 12.7431 12.0782 12.5771 12.0782C12.4111 12.0782 12.2826 11.9467 12.2826 11.7817ZM15.2831 13.3208C15.0906 13.3998 14.8981 13.4673 14.7131 13.4748C14.4261 13.4898 14.1131 13.3733 13.9431 13.2308C13.6791 13.0093 13.4901 12.8853 13.4111 12.4988C13.3771 12.3338 13.3961 12.0782 13.4261 11.9317C13.4941 11.6162 13.4186 11.4137 13.1961 11.2297C13.0151 11.0797 12.7846 11.0382 12.5316 11.0382C12.4371 11.0382 12.3506 10.9967 12.2861 10.9632C12.1806 10.9107 12.0936 10.7792 12.1766 10.6177C12.2031 10.5652 12.3316 10.4377 12.3616 10.4152C12.7051 10.2197 13.1011 10.2837 13.4676 10.4302C13.8071 10.5692 14.0641 10.8242 14.4336 11.1847C14.8111 11.6202 14.8791 11.7402 15.0941 12.0672C15.2641 12.3228 15.4186 12.5853 15.5247 12.8858C15.5887 13.0733 15.5057 13.2268 15.2831 13.3208Z\" fill=\"currentColor\"></path></g><rect x=\"129.348\" y=\"5.5\" width=\"52\" height=\"14\" rx=\"2\" fill=\"currentColor\"></rect><g clip-path=\"url(#dsh-wordmark-badge-clip)\"><path d=\"M132.848 8.93205H134.08V16.137H132.848V8.93205ZM136.5 8.93205H137.732V16.137H136.5V8.93205ZM133.365 13.024V11.99H137.193V13.024H133.365Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M140.397 14.432L140.672 13.453H143.202L143.532 14.432H140.397ZM140.287 16.137H139.055L141.277 8.93205H142.201L142.146 9.74605L140.947 13.915H140.969L140.287 16.137ZM145.039 16.137H143.741L143.07 13.948L143.081 13.937L141.871 9.74605L141.926 8.93205H142.817L145.039 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M146.846 8.93205H149.068C149.852 8.93205 150.443 9.11538 150.839 9.48205C151.235 9.84138 151.433 10.3327 151.433 10.956C151.433 11.22 151.396 11.4657 151.323 11.693C151.249 11.9204 151.125 12.1257 150.949 12.309C150.773 12.4924 150.531 12.65 150.223 12.782C149.922 12.9067 149.541 13.0057 149.079 13.079V13.321H146.846V12.639L148.023 12.485C148.631 12.4044 149.09 12.298 149.398 12.166C149.706 12.034 149.915 11.8764 150.025 11.693C150.135 11.5024 150.19 11.2934 150.19 11.066C150.19 10.6994 150.083 10.417 149.871 10.219C149.658 10.021 149.324 9.92205 148.87 9.92205H146.846V8.93205ZM146.395 8.93205H147.627V16.137H146.395V8.93205ZM151.917 16.093V16.137H150.366L149.024 14.322C148.87 14.1094 148.73 13.9407 148.606 13.816C148.481 13.684 148.345 13.5887 148.199 13.53C148.052 13.464 147.872 13.42 147.66 13.398C147.447 13.3687 147.176 13.3504 146.846 13.343V13.145H149.079C149.233 13.211 149.368 13.2844 149.486 13.365C149.61 13.4457 149.735 13.5447 149.86 13.662C149.992 13.7794 150.138 13.937 150.3 14.135L151.917 16.093Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M153.58 9.57005L153.591 8.93205H154.46L157.584 15.51V16.137H156.704L153.58 9.57005ZM158.024 16.137H156.968L156.88 8.93205H158.024V16.137ZM154.24 16.137H153.096V8.93205H154.152L154.24 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M159.963 8.93205H161.206V16.137H159.963V8.93205ZM160.095 9.96605V8.93205H164.858V9.96605H160.095ZM160.095 16.137V15.103H164.902V16.137H160.095ZM160.095 13.013V11.99H164.374V13.013H160.095Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M169.052 15.257C169.543 15.257 169.895 15.1654 170.108 14.982C170.328 14.7987 170.438 14.5457 170.438 14.223C170.438 14.047 170.405 13.8967 170.339 13.772C170.273 13.6474 170.152 13.5337 169.976 13.431C169.807 13.321 169.558 13.2147 169.228 13.112L168.491 12.881C167.846 12.6757 167.38 12.4044 167.094 12.067C166.808 11.7297 166.665 11.3007 166.665 10.78C166.665 10.428 166.76 10.1017 166.951 9.80105C167.142 9.50038 167.428 9.25838 167.809 9.07505C168.19 8.89172 168.663 8.80005 169.228 8.80005C169.631 8.80005 169.998 8.82938 170.328 8.88805C170.665 8.93938 171.039 9.01638 171.45 9.11905L171.274 10.175C170.834 10.0504 170.442 9.96238 170.097 9.91105C169.76 9.85238 169.463 9.82305 169.206 9.82305C168.737 9.82305 168.403 9.90738 168.205 10.076C168.007 10.2374 167.908 10.439 167.908 10.681C167.908 10.857 167.941 11.0147 168.007 11.154C168.073 11.286 168.19 11.407 168.359 11.517C168.535 11.627 168.784 11.7334 169.107 11.836L169.866 12.078C170.526 12.276 170.995 12.5327 171.274 12.848C171.553 13.156 171.692 13.585 171.692 14.135C171.692 14.5604 171.589 14.9344 171.384 15.257C171.179 15.5797 170.878 15.8327 170.482 16.016C170.093 16.1994 169.609 16.291 169.03 16.291C168.627 16.291 168.212 16.247 167.787 16.159C167.362 16.071 166.9 15.9427 166.401 15.774L166.665 14.718C167.156 14.894 167.6 15.0297 167.996 15.125C168.399 15.213 168.751 15.257 169.052 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M175.809 15.257C176.3 15.257 176.652 15.1654 176.865 14.982C177.085 14.7987 177.195 14.5457 177.195 14.223C177.195 14.047 177.162 13.8967 177.096 13.772C177.03 13.6474 176.909 13.5337 176.733 13.431C176.564 13.321 176.315 13.2147 175.985 13.112L175.248 12.881C174.603 12.6757 174.137 12.4044 173.851 12.067C173.565 11.7297 173.422 11.3007 173.422 10.78C173.422 10.428 173.517 10.1017 173.708 9.80105C173.899 9.50038 174.185 9.25838 174.566 9.07505C174.947 8.89172 175.42 8.80005 175.985 8.80005C176.388 8.80005 176.755 8.82938 177.085 8.88805C177.422 8.93938 177.796 9.01638 178.207 9.11905L178.031 10.175C177.591 10.0504 177.199 9.96238 176.854 9.91105C176.517 9.85238 176.22 9.82305 175.963 9.82305C175.494 9.82305 175.16 9.90738 174.962 10.076C174.764 10.2374 174.665 10.439 174.665 10.681C174.665 10.857 174.698 11.0147 174.764 11.154C174.83 11.286 174.947 11.407 175.116 11.517C175.292 11.627 175.541 11.7334 175.864 11.836L176.623 12.078C177.283 12.276 177.752 12.5327 178.031 12.848C178.31 13.156 178.449 13.585 178.449 14.135C178.449 14.5604 178.346 14.9344 178.141 15.257C177.936 15.5797 177.635 15.8327 177.239 16.016C176.85 16.1994 176.366 16.291 175.787 16.291C175.384 16.291 174.969 16.247 174.544 16.159C174.119 16.071 173.657 15.9427 173.158 15.774L173.422 14.718C173.913 14.894 174.357 15.0297 174.753 15.125C175.156 15.213 175.508 15.257 175.809 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path></g><defs><clipPath id=\"dsh-wordmark-whale-clip\"><rect width=\"23.16\" height=\"17.0435\" fill=\"white\" transform=\"translate(0.141602 3.52185)\"></rect></clipPath><clipPath id=\"dsh-wordmark-badge-clip\"><rect width=\"46\" height=\"14\" fill=\"white\" transform=\"translate(132.348 5.5)\"></rect></clipPath></defs></svg>";

    const NS = 'deepseek-chat-switch';
    const SITE = 'https://chat.deepseek.com/';
    const BOOTSTRAP_URL = 'https://chat.deepseek.com/robots.txt';
    const WORKSPACE = 'dsh-deepseek-chat';
    const AUTH_STORE = 'dsh-deepseek-chat.auth';
    const LAYOUT_STORE = 'dsh-deepseek-chat.layout';
    const BLUE = '#4D6BFE';

    let localeService = null;
    let themeService = null;
    let tr = key => key;

    /* ---------------------------------------------------------------- mode */

    function readLayout() {
      try {
        const raw = localStorage.getItem(LAYOUT_STORE);
        if (raw === null) return { mode: 'harness', webSidebarOpen: false };
        const parsed = JSON.parse(raw);
        return {
          mode: parsed !== null && parsed.mode === 'chat' ? 'chat' : 'harness',
          webSidebarOpen: parsed !== null && parsed.webSidebarOpen === true,
        };
      } catch (error) {
        return { mode: 'harness', webSidebarOpen: false };
      }
    }
    function saveLayout() {
      try {
        localStorage.setItem(LAYOUT_STORE, JSON.stringify({
          mode,
          webSidebarOpen: chatSidebarWanted,
        }));
      } catch (error) { /* layout is a convenience, not required */ }
    }

    const initialLayout = readLayout();
    let mode = initialLayout.mode;
    let chatSidebarWanted = initialLayout.webSidebarOpen;
    let restoringWebSidebar = mode === 'chat' && chatSidebarWanted;
    const modeListeners = new Set();
    let activeMenuClose = null;

    function subscribeMode(listener) {
      modeListeners.add(listener);
      return () => { modeListeners.delete(listener); };
    }
    function getMode() { return mode; }
    function setMode(next) {
      if (next !== 'chat' && next !== 'harness') return;
      if (mode === next) return;
      mode = next;
      if (mode === 'chat') {
        restoringWebSidebar = chatSidebarWanted;
        setWebSidebarOpen(chatSidebarWanted);
      } else {
        restoringWebSidebar = false;
        setWebSidebarOpen(false);
      }
      saveLayout();
      for (const listener of [...modeListeners]) listener();
    }
    function useMode() {
      return useSyncExternalStore(subscribeMode, getMode, getMode);
    }

    /* The website owns its sidebar. This flag mirrors its observable state so
       the DSH sidebar can step aside while the chat sidebar replaces it. */
    let webSidebarOpen = mode === 'chat' && chatSidebarWanted;
    const webSidebarOpenListeners = new Set();

    function subscribeWebSidebarOpen(listener) {
      webSidebarOpenListeners.add(listener);
      return () => { webSidebarOpenListeners.delete(listener); };
    }
    function getWebSidebarOpen() { return webSidebarOpen; }
    function setWebSidebarOpen(next) {
      const open = next === true;
      if (webSidebarOpen === open) return;
      webSidebarOpen = open;
      for (const listener of [...webSidebarOpenListeners]) listener();
    }
    function useWebSidebarOpen() {
      return useSyncExternalStore(subscribeWebSidebarOpen, getWebSidebarOpen, getWebSidebarOpen);
    }

    /* --------------------------------------------------------- web sidebar */
    /* The website owns its sidebar state and its own toggle button. The menu
       forwards a click to that button instead of forcing CSS, so the site's
       layout, animation and persisted choice stay intact. */

    /* --------------------------------------------------------------- login */

    function parseToken(raw) {
      if (typeof raw !== 'string' || raw === '') return '';
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.value === 'string') return parsed.value;
        if (typeof parsed === 'string') return parsed;
      } catch (error) { /* not JSON */ }
      return '';
    }
    function readAuth() {
      try {
        const raw = localStorage.getItem(AUTH_STORE);
        if (raw === null) return null;
        const parsed = JSON.parse(raw);
        if (parsed === null || typeof parsed !== 'object') return null;
        if (typeof parsed.userToken !== 'string' || parsed.userToken === '') return null;
        return {
          userToken: parsed.userToken,
          userInfo: typeof parsed.userInfo === 'string' ? parsed.userInfo : '',
          savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
        };
      } catch (error) { return null; }
    }
    let auth = readAuth();

    function saveAuth(userToken, userInfo) {
      if (typeof userToken !== 'string' || userToken === '') return;
      if (auth !== null && auth.userToken === userToken && auth.userInfo === (userInfo || '')) return;
      auth = { userToken, userInfo: userInfo || '', savedAt: Date.now() };
      try { localStorage.setItem(AUTH_STORE, JSON.stringify(auth)); } catch (error) { /* ignore */ }
    }
    function clearAuth() {
      auth = null;
      try { localStorage.removeItem(AUTH_STORE); } catch (error) { /* ignore */ }
    }
    function accountName(info) {
      if (info === null || typeof info !== 'object') return '';
      const values = [
        info.name, info.nickname, info.display_name, info.username,
        info.email, info.mobile_number, info.phone, info.mobile,
      ];
      const found = values.find(value => typeof value === 'string' && value.trim() !== '');
      if (found === undefined) return '';
      const value = found.trim();
      if (value.includes('@')) return value.replace(/^(.{1,2}).*(@.*)$/, '$1***$2');
      if (/^\d{6,}$/.test(value)) return `${value.slice(0, 3)}****${value.slice(-4)}`;
      return value.length > 18 ? `${value.slice(0, 18)}…` : value;
    }

    /* --------------------------------------------------------------- theme */

    function currentScheme() {
      try {
        const snapshot = themeService === null ? undefined : themeService.getTheme();
        const scheme = snapshot && snapshot.active ? snapshot.active.colorScheme : 'dark';
        return scheme === 'light' ? 'light' : 'dark';
      } catch (error) { return 'dark'; }
    }

    const FALLBACK = {
      light: {
        bg: '#ffffff', layer1: '#ffffff', layer2: '#f0f1f3', overlay: '#ffffff',
        menu: '#ffffff', label: '#0f1115', label2: '#667085', border: '#e4e7ec',
        border2: '#d0d5dd', brand: BLUE, idle: '#98a2b3',
      },
      dark: {
        bg: '#1b1b1c', layer1: '#242426', layer2: '#2e2e31', overlay: '#242426',
        menu: '#242426', label: '#f9fafb', label2: '#a1a1aa', border: '#3f3f46',
        border2: '#52525b', brand: BLUE, idle: '#71717a',
      },
    };
    const TOKEN_MAP = {
      bg: '--dsw-alias-bg-base',
      layer1: '--dsw-alias-bg-layer-1',
      layer2: '--dsw-alias-bg-layer-2',
      overlay: '--dsw-alias-bg-overlay',
      menu: '--dsw-menu-surface-fill',
      label: '--dsw-alias-label-primary',
      label2: '--dsw-alias-label-secondary',
      border: '--dsw-alias-border-l1',
      border2: '--dsw-alias-border-l2',
      brand: '--dsw-alias-brand-primary',
      idle: '--dsw-alias-state-idle-primary',
    };
    function readThemeVars() {
      const fallback = FALLBACK[currentScheme()];
      const probe = document.querySelector('.dsc-mark-trigger')
        || document.querySelector('[data-slot="sidebar.brand.mark"]')
        || document.querySelector('[data-slot="sidebar.brand.name"]')
        || document.body;
      let style = null;
      try { style = getComputedStyle(probe); } catch (error) { style = null; }
      const vars = {};
      for (const [key, token] of Object.entries(TOKEN_MAP)) {
        let value = '';
        try { value = style === null ? '' : style.getPropertyValue(token).trim(); } catch (error) { value = ''; }
        vars[`--dsc-${key}`] = value === '' ? fallback[key] : value;
      }
      const scheme = currentScheme();
      vars['--dsc-float-bg'] = scheme === 'light' ? '#ffffff' : '#1b1b1c';
      vars['--dsc-float-hover'] = scheme === 'light' ? '#f0f1f3' : '#2e2e31';
      return vars;
    }

    function cleanUserAgent() {
      const raw = navigator.userAgent;
      const chrome = (raw.match(/Chrome\/(\d+)/) || [])[1] || '152';
      const platform = /Windows/.test(raw)
        ? 'Windows NT 10.0; Win64; x64'
        : /Mac OS X/.test(raw)
          ? 'Macintosh; Intel Mac OS X 10_15_7'
          : 'X11; Linux x86_64';
      return `Mozilla/5.0 (${platform}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chrome}.0.0.0 Safari/537.36`;
    }

    function openExternal() {
      try { window.open(SITE, '_blank', 'noopener,noreferrer'); } catch (error) { /* ignore */ }
    }

    /* -------------------------------------------------------------- locale */

    function subscribeLocale(listener) {
      return localeService === null ? () => {} : localeService.subscribe(listener);
    }
    function localeSnapshot() {
      return localeService === null ? null : localeService.getSnapshot();
    }
    function useLocaleTick() {
      useSyncExternalStore(subscribeLocale, localeSnapshot, localeSnapshot);
    }

    /* ----------------------------------------------------------------- svg */

    function RawGlyph({ svg, width, height, className }) {
      return h('span', {
        className: className || 'dsc-glyph',
        style: { width, height, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none' },
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: svg },
      });
    }
    function MarkGlyph({ size }) {
      return h(RawGlyph, { svg: MARK_SVG, width: size, height: Math.round(size * 0.736), className: 'dsc-glyph dsc-glyph-mark' });
    }
    function Chevron() {
      return h('svg', { className: 'dsc-chevron', viewBox: '0 0 10 10', width: 10, height: 10, 'aria-hidden': 'true' },
        h('path', { d: 'M2.2 3.7 5 6.5l2.8-2.8', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function CheckIcon() {
      return h('svg', { className: 'dsc-check', viewBox: '0 0 16 16', width: 15, height: 15, 'aria-hidden': 'true' },
        h('path', { d: 'M3.5 8.4 6.6 11.4 12.5 4.9', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function ExternalIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('path', { d: 'M9.2 3.2h3.6v3.6M12.8 3.2 7.6 8.4', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M12.2 9.4v2.6c0 .6-.5 1.1-1.1 1.1H4.3c-.6 0-1.1-.5-1.1-1.1V5.2c0-.6.5-1.1 1.1-1.1h2.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }));
    }
    function RefreshIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('path', { d: 'M13 8a5 5 0 1 1-1.6-3.7M13 3.2v3.1H9.9', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }
    function SidebarIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('rect', { x: 2.2, y: 2.8, width: 11.6, height: 10.4, rx: 1.6, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M6.2 2.9v10.2', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }));
    }
    /* --------------------------------------------------------------- popover */

    function usePopover() {
      const [open, setOpen] = useState(false);
      const [rect, setRect] = useState(null);
      const triggerRef = useRef(null);
      const close = useCallback(() => setOpen(false), []);
      const toggle = useCallback(rectValue => {
        if (open) { setOpen(false); return; }
        const anchor = rectValue !== undefined && rectValue !== null && typeof rectValue.left === 'number'
          ? rectValue
          : (triggerRef.current === null ? null : triggerRef.current.getBoundingClientRect());
        if (anchor === null) return;
        setRect(anchor);
        setOpen(true);
      }, [open]);
      return { open, rect, triggerRef, close, toggle };
    }

    function ProductMenu({ rect, current, onClose }) {
      useLocaleTick();
      const menuRef = useRef(null);
      const itemRefs = useRef([]);
      const currentIndex = current === 'chat' ? 1 : 0;
      const webOpen = useWebSidebarOpen();

      useEffect(() => {
        const menu = menuRef.current;
        if (typeof activeMenuClose === 'function' && activeMenuClose !== onClose) {
          try { activeMenuClose(); } catch (error) { /* ignore */ }
        }
        activeMenuClose = onClose;
        const focusTimer = setTimeout(() => {
          const item = itemRefs.current[currentIndex] || itemRefs.current[0];
          if (item) item.focus({ preventScroll: true });
        }, 20);
        const onKey = event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
            return;
          }
          if (event.key === 'Tab') { onClose(); return; }
          const items = itemRefs.current.filter(Boolean);
          if (items.length === 0) return;
          const index = items.indexOf(document.activeElement);
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            items[(index + 1 + items.length) % items.length].focus();
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            items[(index - 1 + items.length) % items.length].focus();
          } else if (event.key === 'Home') {
            event.preventDefault();
            items[0].focus();
          } else if (event.key === 'End') {
            event.preventDefault();
            items[items.length - 1].focus();
          }
        };
        const onPointer = event => {
          if (menu !== null && menu.contains(event.target)) return;
          const target = event.target;
          if (target !== null && typeof target.closest === 'function' && target.closest('[data-dsc-trigger]') !== null) return;
          onClose();
        };
        const onResize = () => onClose();
        document.addEventListener('keydown', onKey, true);
        window.addEventListener('resize', onResize);
        const pointerTimer = setTimeout(() => document.addEventListener('pointerdown', onPointer, true), 0);
        return () => {
          clearTimeout(focusTimer);
          clearTimeout(pointerTimer);
          if (activeMenuClose === onClose) activeMenuClose = null;
          document.removeEventListener('keydown', onKey, true);
          document.removeEventListener('pointerdown', onPointer, true);
          window.removeEventListener('resize', onResize);
        };
      }, [currentIndex, onClose]);

      if (rect === null) return null;
      const openAbove = rect.bottom + 330 > window.innerHeight;
      const width = 278;
      const left = Math.min(Math.max(8, rect.left - 4), Math.max(8, window.innerWidth - width - 8));
      const position = openAbove
        ? { left, bottom: Math.max(8, window.innerHeight - rect.top + 6) }
        : { left, top: rect.bottom + 6 };
      const themeVars = readThemeVars();

      const product = (key, color, title, desc, check) => h('button', {
        type: 'button', role: 'menuitemradio', 'aria-checked': check,
        className: 'dsc-item', ref: node => { itemRefs.current[key === 'chat' ? 1 : 0] = node; },
        onClick: () => { onClose(); setMode(key); },
      },
      h('span', { className: 'dsc-item-icon', style: color === null ? undefined : { color } }, h(MarkGlyph, { size: 22 })),
      h('span', { className: 'dsc-item-text' },
        h('span', { className: 'dsc-item-title' }, title),
        h('span', { className: 'dsc-item-desc' }, desc)),
      check ? h(CheckIcon) : null);

      return ReactDOM.createPortal(
        h('div', {
          className: 'dsc-menu', role: 'menu', 'aria-label': tr('menu.label'), ref: menuRef,
          style: { ...position, width, ...themeVars },
        },
        product('harness', null, tr('harness.name'), tr('harness.desc'), current === 'harness'),
        product('chat', BLUE, tr('chat.name'), tr('chat.desc'), current === 'chat'),
        current === 'chat'
          ? h(React.Fragment, null,
            h('div', { className: 'dsc-divider' }),
            h('button', {
              type: 'button', role: 'menuitem',
              className: 'dsc-item', ref: node => { itemRefs.current[2] = node; },
              onClick: () => {
                if (guestControl.toggleWebSidebar !== null) guestControl.toggleWebSidebar();
                onClose();
              },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(SidebarIcon)),
            h('span', { className: 'dsc-item-text' },
              h('span', { className: 'dsc-item-title' }, tr('webSidebar')),
              h('span', { className: 'dsc-item-desc' }, tr(webOpen ? 'webSidebar.closeDesc' : 'webSidebar.openDesc'))),
            null),
            h('button', {
              type: 'button', role: 'menuitem', className: 'dsc-item dsc-item-compact',
              ref: node => { itemRefs.current[3] = node; },
              onClick: () => { onClose(); if (guestControl.refresh !== null) guestControl.refresh(); },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(RefreshIcon)),
            h('span', { className: 'dsc-item-text' }, h('span', { className: 'dsc-item-title' }, tr('refresh'))),
            null),
            h('button', {
              type: 'button', role: 'menuitem', className: 'dsc-item dsc-item-compact',
              ref: node => { itemRefs.current[4] = node; },
              onClick: () => { onClose(); openExternal(); },
            },
            h('span', { className: 'dsc-item-icon dsc-item-icon-muted' }, h(ExternalIcon)),
            h('span', { className: 'dsc-item-text' }, h('span', { className: 'dsc-item-title' }, tr('open.browser'))),
            null))
          : null,
        h('div', { className: 'dsc-divider' }),
        h('div', { className: 'dsc-foot' }, tr('menu.foot'))),
        document.body);
    }

    /* ------------------------------------------------------------ switchers */

    function BrandMarkSwitcher({ size }) {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const color = modeNow === 'chat' ? BLUE : 'inherit';
      return h(React.Fragment, null,
        h('span', {
          ref: popover.triggerRef,
          className: 'dsc-mark-trigger', role: 'button', tabIndex: -1,
          'data-dsc-trigger': 'true',
          'aria-haspopup': 'menu', 'aria-expanded': popover.open,
          'aria-label': tr('switch.label'), title: tr('switch.label'),
          style: { color },
          onClick: event => { event.preventDefault(); event.stopPropagation(); popover.toggle(event.currentTarget.getBoundingClientRect()); },
          onMouseDown: event => { event.stopPropagation(); },
        },
        h(MarkGlyph, { size }),
        h(Chevron)),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    function BrandNameSwitcher() {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const isChat = modeNow === 'chat';
      const color = isChat ? BLUE : 'inherit';
      const badgeBackground = isChat ? BLUE : 'var(--dsw-alias-label-primary, #0f1115)';
      const badgeColor = isChat ? '#ffffff' : 'var(--dsw-alias-label-primary-inverted, #ffffff)';
      return h(React.Fragment, null,
        h('span', {
          ref: popover.triggerRef,
          className: 'dsc-wordmark', role: 'button', tabIndex: -1,
          'data-dsc-trigger': 'true',
          'aria-haspopup': 'menu', 'aria-expanded': popover.open,
          'aria-label': tr('switch.label'), title: tr('switch.label'),
          style: { color },
          onClick: event => { event.preventDefault(); event.stopPropagation(); popover.toggle(event.currentTarget.getBoundingClientRect()); },
          onMouseDown: event => { event.stopPropagation(); },
        },
        h('span', { className: 'dsc-wordmark-art', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: WORDMARK_SVG } }),
        h('span', { className: 'dsc-wordmark-badge', style: { background: badgeBackground, color: badgeColor } }, isChat ? 'CHAT' : 'HARNESS')),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    function FloatingProductTrigger({ onRefresh, canRefresh }) {
      useLocaleTick();
      const popover = usePopover();
      const modeNow = useMode();
      useEffect(() => { popover.close(); }, [modeNow, popover.close]);
      const isChat = modeNow === 'chat';
      const color = isChat ? BLUE : 'inherit';
      const badgeBackground = isChat ? BLUE : 'var(--dsc-label, #0f1115)';
      return h(React.Fragment, null,
        h('div', { className: 'dsc-floating-trigger', style: { color } },
          canRefresh
            ? h('button', {
              type: 'button', className: 'dsc-floating-whale',
              title: tr('refresh'), 'aria-label': tr('refresh'),
              onClick: onRefresh,
            }, h(MarkGlyph, { size: 18 }))
            : h('span', { className: 'dsc-floating-whale dsc-floating-whale-static', 'aria-hidden': 'true' }, h(MarkGlyph, { size: 18 })),
          h('button', {
            ref: popover.triggerRef, type: 'button', className: 'dsc-floating-menu',
            'data-dsc-trigger': 'true', title: tr('switch.label'), 'aria-label': tr('switch.label'),
            'aria-haspopup': 'menu', 'aria-expanded': popover.open,
            onClick: event => popover.toggle(event.currentTarget.getBoundingClientRect()),
          },
          h('span', { className: 'dsc-floating-brand' },
            h('span', { className: 'dsc-wordmark-art', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: WORDMARK_SVG } }),
            h('span', { className: 'dsc-wordmark-badge', style: { background: badgeBackground, color: '#ffffff' } }, isChat ? 'CHAT' : 'HARNESS')),
          h(Chevron))),
        popover.open
          ? h(ProductMenu, { rect: popover.rect, current: modeNow, onClose: popover.close })
          : null);
    }

    /* --------------------------------------------------------------- guest */

    const guestControl = { refresh: null, toggleWebSidebar: null, setWebSidebar: null };

    const READ_AUTH_JS = `(() => {
      const result = { href: location.href, title: document.title, raw: null, info: null, token: '', user: null };
      try {
        result.raw = localStorage.getItem('userToken');
        result.info = localStorage.getItem('__appKit_userInfo');
      } catch (error) { /* ignore */ }
      try {
        if (result.raw !== null) {
          const parsed = JSON.parse(result.raw);
          if (parsed && typeof parsed.value === 'string') result.token = parsed.value;
        }
      } catch (error) { /* ignore */ }
      try {
        if (result.info !== null) {
          const parsed = JSON.parse(result.info);
          if (parsed && parsed.value && typeof parsed.value === 'object') result.user = parsed.value;
        }
      } catch (error) { /* ignore */ }
      return result;
    })()`;

    const READ_WEB_SIDEBAR_JS = `(() => {
      const nodes = [...document.querySelectorAll('div, aside, section')];
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
      }
      return false;
    })()`;

    const BOOTSTRAP_JS = payload => `(() => {
      const data = ${JSON.stringify(payload)};
      try {
        if (data.userToken) localStorage.setItem('userToken', data.userToken);
        if (data.userInfo) localStorage.setItem('__appKit_userInfo', data.userInfo);
        localStorage.setItem('__appKit_@deepseek/chat_themePreference', JSON.stringify({ value: data.scheme, __version: '0' }));
        localStorage.setItem('closeUnsafeEnvWarn', JSON.stringify({ value: true, __version: '0' }));
      } catch (error) { /* ignore */ }
      return true;
    })()`;

    const GUEST_CSS = '::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:rgba(128,128,128,.32);border-radius:8px;border:2px solid transparent;background-clip:padding-box}::-webkit-scrollbar-thumb:hover{background:rgba(128,128,128,.48);background-clip:padding-box}::selection{background:rgba(77,107,254,.24)}';

    function useDeepSeekGuest(enabled) {
      const hostRef = useRef(null);
      const [attempt, setAttempt] = useState(0);
      const [state, setState] = useState({
        phase: 'idle', error: '', loggedIn: false, account: '', notice: '',
      });
      const noticeTimer = useRef(0);

      useEffect(() => {
        if (state.notice === '') return undefined;
        clearTimeout(noticeTimer.current);
        noticeTimer.current = setTimeout(() => setState(current => ({ ...current, notice: '' })), 9000);
        return () => clearTimeout(noticeTimer.current);
      }, [state.notice]);

      useEffect(() => {
        if (!enabled) return undefined;
        const host = hostRef.current;
        const bridge = window.dshDesktop === undefined ? undefined : window.dshDesktop.browser;
        setState({ phase: 'boot', error: '', loggedIn: false, account: '', notice: '' });
        if (host === null) return undefined;
        if (bridge === undefined || typeof bridge.acquire !== 'function' || typeof bridge.release !== 'function') {
          setState(current => ({ ...current, phase: 'unsupported' }));
          return undefined;
        }

        let disposed = false;
        let webview = null;
        let lease = null;
        let unsubscribeOpen = null;
        let attachTimer = 0;
        let siteTimer = 0;
        let pollTimer = 0;
        let sidebarPoll = 0;
        let restoreTimer = 0;
        let restoreSettleTimer = 0;
        let noTokenTimer = 0;
        let stage = 'blank';
        let ready = false;
        let cleared = false;

        const clearTimers = () => {
          clearTimeout(attachTimer);
          clearTimeout(siteTimer);
          clearInterval(pollTimer);
          clearInterval(sidebarPoll);
          clearTimeout(restoreTimer);
          clearTimeout(restoreSettleTimer);
          clearTimeout(noTokenTimer);
          attachTimer = 0; siteTimer = 0; pollTimer = 0; sidebarPoll = 0;
          restoreTimer = 0; restoreSettleTimer = 0; noTokenTimer = 0;
        };
        const fail = (phase, message) => {
          if (disposed) return;
          clearTimers();
          setState(current => ({ ...current, phase, error: message || '' }));
        };
        const safeUrl = () => {
          try { return webview === null ? '' : String(webview.getURL()); } catch (error) { return ''; }
        };
        const isAbort = error => {
          const text = String(error === null || error === undefined ? '' : (error.message || error));
          return text.includes('ERR_ABORTED') || text.includes('-3');
        };
        const load = url => {
          if (webview === null) return;
          try {
            webview.loadURL(url).catch(error => {
              if (!disposed && !isAbort(error)) fail('error', String(error && error.message || error));
            });
          } catch (error) {
            if (!disposed) fail('error', String(error && error.message || error));
          }
        };
        const injectAuth = async () => {
          const payload = {
            userToken: auth === null ? '' : auth.userToken,
            userInfo: auth === null ? '' : auth.userInfo,
            scheme: currentScheme(),
          };
          try { await webview.executeJavaScript(BOOTSTRAP_JS(payload)); } catch (error) { /* page may already be loading */ }
        };
        const injectWebStyles = () => {
          if (webview === null) return;
          try { webview.insertCSS(GUEST_CSS); } catch (error) { /* cosmetic */ }
        };
        const applyAuth = result => {
          if (disposed || result === null || typeof result !== 'object') return;
          const token = typeof result.token === 'string' ? result.token : '';
          const href = typeof result.href === 'string' ? result.href : '';
          const onSignIn = href.includes('/sign_in');
          if (token !== '' && !onSignIn) {
            clearTimeout(noTokenTimer);
            noTokenTimer = 0;
            cleared = false;
            if (typeof result.raw === 'string') saveAuth(result.raw, typeof result.info === 'string' ? result.info : '');
            setState(current => ({ ...current, loggedIn: true, account: accountName(result.user) }));
            return;
          }
          setState(current => current.loggedIn ? { ...current, loggedIn: false, account: '' } : current);
          if (auth !== null && !cleared && onSignIn && noTokenTimer === 0) {
            noTokenTimer = setTimeout(() => {
              noTokenTimer = 0;
              if (disposed || auth === null) return;
              cleared = true;
              clearAuth();
              setState(current => ({ ...current, loggedIn: false, account: '', notice: tr('login.expired') }));
            }, 12000);
          }
        };
        const pollAuth = async () => {
          if (disposed || webview === null) return;
          try { applyAuth(await webview.executeJavaScript(READ_AUTH_JS)); } catch (error) { /* navigation in progress */ }
        };
        const pollWebSidebar = async () => {
          if (disposed || webview === null || restoringWebSidebar) return;
          try {
            const open = (await webview.executeJavaScript(READ_WEB_SIDEBAR_JS)) === true;
            if (!disposed) {
              setWebSidebarOpen(open);
              if (chatSidebarWanted !== open) {
                chatSidebarWanted = open;
                saveLayout();
              }
            }
          } catch (error) { /* navigation in progress */ }
        };
        const startPolling = () => {
          clearInterval(pollTimer);
          pollTimer = setInterval(pollAuth, 2200);
          setTimeout(pollAuth, 500);
        };
        const onDomReady = () => {
          if (disposed || webview === null) return;
          if (stage === 'blank') {
            stage = 'bootstrap';
            clearTimeout(attachTimer);
            attachTimer = 0;
            try { webview.setUserAgent(cleanUserAgent()); } catch (error) { /* keep the default UA */ }
            load(BOOTSTRAP_URL);
          } else if (stage === 'bootstrap') {
            stage = 'site';
            const injected = injectAuth();
            const guard = new Promise(resolve => setTimeout(resolve, 1500));
            void Promise.race([injected, guard]).finally(() => load(SITE));
          } else {
            injectWebStyles();
          }
        };
        const onStopLoading = () => {
          if (disposed || webview === null) return;
          const url = safeUrl();
          if (stage !== 'site' || !url.startsWith('https://chat.deepseek.com/')) return;
          injectWebStyles();
          if (ready) return;
          ready = true;
          clearTimeout(siteTimer);
          siteTimer = 0;
          setState(current => ({ ...current, phase: 'ready' }));
          try { webview.focus(); } catch (error) { /* focus is best-effort */ }
          guestControl.refresh = () => {
            try { webview.reload(); } catch (error) { /* ignore */ }
          };
          guestControl.toggleWebSidebar = () => {
            try {
              webview.executeJavaScript(`(() => {
                const isOpen = (() => {
                  for (const node of document.querySelectorAll('div, aside, section')) {
                    const rect = node.getBoundingClientRect();
                    if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
                  }
                  return false;
                })();
                const buttons = [...document.querySelectorAll('.ds-button, button, [role="button"]')]
                  .filter(el => {
                    const rect = el.getBoundingClientRect();
                    return rect.width > 0 && rect.height > 0 && rect.top < 80 && rect.left < 300;
                  })
                  .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
                if (buttons.length === 0) return isOpen;
                const target = isOpen ? buttons[buttons.length - 1] : buttons[0];
                target.click();
                return !isOpen;
              })()`).then(next => {
                if (disposed) return;
                clearTimeout(restoreTimer);
                clearTimeout(restoreSettleTimer);
                restoreTimer = 0;
                restoreSettleTimer = 0;
                restoringWebSidebar = false;
                const open = next === true;
                setWebSidebarOpen(open);
                if (chatSidebarWanted !== open) {
                  chatSidebarWanted = open;
                  saveLayout();
                }
              }).catch(() => {});
            } catch (error) { /* ignore */ }
          };
          guestControl.setWebSidebar = wanted => {
            const want = wanted === true;
            try {
              webview.executeJavaScript(`(() => {
                const want = ${want ? 'true' : 'false'};
                const isOpen = (() => {
                  for (const node of document.querySelectorAll('div, aside, section')) {
                    const rect = node.getBoundingClientRect();
                    if (rect.width > 180 && rect.width < 380 && rect.height > 300 && rect.left < 40) return true;
                  }
                  return false;
                })();
                if (isOpen === want) return isOpen;
                const buttons = [...document.querySelectorAll('.ds-button, button, [role="button"]')]
                  .filter(el => {
                    const rect = el.getBoundingClientRect();
                    return rect.width > 0 && rect.height > 0 && rect.top < 80 && rect.left < 300;
                  })
                  .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
                if (buttons.length === 0) return isOpen;
                const target = want ? buttons[0] : buttons[buttons.length - 1];
                target.click();
                return want;
              })()`).then(next => {
                if (!disposed) setWebSidebarOpen(next === true);
              }).catch(() => {});
            } catch (error) { /* ignore */ }
          };
          startPolling();
          void pollWebSidebar();
          sidebarPoll = setInterval(pollWebSidebar, 900);
          if (mode === 'chat' && chatSidebarWanted) {
            restoreTimer = setTimeout(() => {
              restoreTimer = 0;
              if (disposed || guestControl.setWebSidebar === null) return;
              guestControl.setWebSidebar(true);
              restoreSettleTimer = setTimeout(() => {
                restoreSettleTimer = 0;
                if (disposed) return;
                restoringWebSidebar = false;
                void pollWebSidebar();
              }, 1200);
            }, 700);
          } else {
            restoringWebSidebar = false;
          }
        };
        const onFailLoad = event => {
          if (disposed || event === undefined || event === null) return;
          if (event.isMainFrame !== true || event.errorCode === -3) return;
          if (stage === 'blank') return;
          fail('error', event.errorDescription || tr('error.load'));
        };
        const onGone = () => { if (!disposed) fail('error', tr('error.gone')); };

        (async () => {
          let reservation;
          try {
            reservation = await bridge.acquire(WORKSPACE);
          } catch (error) {
            fail('error', String(error && error.message || error));
            return;
          }
          if (disposed) {
            try { await bridge.release(reservation.lease); } catch (error) { /* ignore */ }
            return;
          }
          lease = reservation.lease;
          if (typeof bridge.onOpenRequested === 'function') {
            try {
              unsubscribeOpen = bridge.onOpenRequested(lease, url => {
                try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (error) { /* ignore */ }
              });
            } catch (error) { unsubscribeOpen = null; }
          }
          const element = document.createElement('webview');
          element.className = 'dsc-webview';
          element.setAttribute('name', lease);
          element.setAttribute('partition', reservation.partition);
          element.setAttribute('src', 'about:blank#' + lease);
          element.setAttribute('allowpopups', '');
          element.setAttribute('aria-label', tr('chat.name'));
          element.addEventListener('dom-ready', onDomReady);
          element.addEventListener('did-stop-loading', onStopLoading);
          element.addEventListener('did-fail-load', onFailLoad);
          element.addEventListener('render-process-gone', onGone);
          element.addEventListener('destroyed', onGone);
          webview = element;
          host.append(element);
          attachTimer = setTimeout(() => {
            attachTimer = 0;
            if (!disposed && stage !== 'site') fail('attach', tr('error.attach'));
          }, 15000);
          siteTimer = setTimeout(() => {
            siteTimer = 0;
            if (!disposed && !ready) fail('timeout', tr('error.timeout'));
          }, 40000);
        })();

        return () => {
          disposed = true;
          clearTimers();
          if (typeof unsubscribeOpen === 'function') {
            try { unsubscribeOpen(); } catch (error) { /* ignore */ }
            unsubscribeOpen = null;
          }
          guestControl.refresh = null;
          guestControl.toggleWebSidebar = null;
          guestControl.setWebSidebar = null;
          restoringWebSidebar = false;
          setWebSidebarOpen(false);
          if (webview !== null) {
            try { webview.remove(); } catch (error) { /* ignore */ }
            webview = null;
          }
          if (lease !== null) {
            const id = lease;
            lease = null;
            try { bridge.release(id).catch(() => {}); } catch (error) { /* ignore */ }
          }
        };
      }, [enabled, attempt]);

      const reload = useCallback(() => setAttempt(value => value + 1), []);
      return {
        hostRef, phase: state.phase, error: state.error, loggedIn: state.loggedIn,
        account: state.account, notice: state.notice, reload,
        restoring: auth !== null && state.phase !== 'ready',
      };
    }

    /* -------------------------------------------------------------- surface */

    function useSidebarRect() {
      const [rect, setRect] = useState({ left: 280, top: 40, width: 280 });
      useEffect(() => {
        let frame = 0;
        const measure = () => {
          frame = 0;
          const slot = document.querySelector('[data-slot="sidebar"]');
          let column = slot === null ? null : slot.firstElementChild;
          if (column === null) {
            let node = document.querySelector('.dsc-mark-trigger');
            while (node !== null && node !== document.body) {
              const candidate = node.getBoundingClientRect();
              if (candidate.height > 300 && candidate.width > 40) { column = node; break; }
              node = node.parentElement;
            }
          }
          if (column === null) return;
          const value = column.getBoundingClientRect();
          if (value.width <= 0 || value.height <= 0) return;
          const next = {
            left: Math.round(value.right),
            top: Math.round(value.top),
            width: Math.round(value.width),
          };
          setRect(previous => previous.left === next.left && previous.top === next.top && previous.width === next.width ? previous : next);
        };
        const schedule = () => {
          if (frame === 0) frame = requestAnimationFrame(measure);
        };
        schedule();
        const slot = document.querySelector('[data-slot="sidebar"]');
        const column = slot === null ? null : slot.firstElementChild;
        let observer = null;
        if (column !== null && typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(schedule);
          observer.observe(column);
        }
        window.addEventListener('resize', schedule);
        const timer = setInterval(schedule, 900);
        return () => {
          if (frame !== 0) cancelAnimationFrame(frame);
          if (observer !== null) observer.disconnect();
          window.removeEventListener('resize', schedule);
          clearInterval(timer);
        };
      }, []);
      return rect;
    }

    function GuestVeil({ phase, error, restoring, onRetry }) {
      useLocaleTick();
      if (phase === 'unsupported' || phase === 'error' || phase === 'attach' || phase === 'timeout') {
        const title = phase === 'unsupported' ? tr('error.unsupportedTitle')
          : phase === 'attach' ? tr('error.attachTitle')
            : phase === 'timeout' ? tr('error.timeoutTitle')
              : tr('error.title');
        const body = phase === 'unsupported' ? tr('error.unsupportedBody')
          : phase === 'attach' ? tr('error.attachBody')
            : phase === 'timeout' ? tr('error.timeoutBody')
              : (error !== '' ? error : tr('error.body'));
        return h('div', { className: 'dsc-veil' },
          h('div', { className: 'dsc-veil-inner' },
            h('div', { className: 'dsc-veil-mark', style: { color: BLUE } }, h(MarkGlyph, { size: 28 })),
            h('div', { className: 'dsc-veil-title' }, title),
            h('div', { className: 'dsc-veil-body' }, body),
            h('div', { className: 'dsc-veil-actions' },
              phase === 'unsupported' ? null : h('button', { type: 'button', className: 'dsc-btn dsc-btn-primary', onClick: onRetry }, tr('retry')),
              h('button', { type: 'button', className: 'dsc-btn', onClick: openExternal }, tr('open.browser')),
              h('button', { type: 'button', className: 'dsc-btn', onClick: () => setMode('harness') }, tr('back')))));
      }
      return h('div', { className: 'dsc-veil' },
        h('div', { className: 'dsc-veil-inner' },
          h('span', { className: 'dsc-spinner', 'aria-hidden': 'true' }),
          h('div', { className: 'dsc-veil-title' }, restoring ? tr('loading.restore') : tr('loading.title')),
          h('div', { className: 'dsc-veil-body' }, restoring ? tr('loading.restoreBody') : tr('loading.body'))));
    }

    function ContentSurface() {
      useLocaleTick();
      const modeNow = useMode();
      const enabled = modeNow === 'chat';
      const guest = useDeepSeekGuest(enabled);
      const sidebar = useSidebarRect();
      const webOpen = useWebSidebarOpen();
      const themeVars = readThemeVars();

      const refreshPage = () => {
        if (guest.phase !== 'ready') return;
        try {
          if (guestControl.refresh !== null) guestControl.refresh();
        } catch (error) { /* ignore */ }
      };

      useEffect(() => {
        const root = document.documentElement;
        const hide = enabled && webOpen;
        root.classList.toggle('dsc-dsh-sidebar-hidden', hide);
        return () => { root.classList.remove('dsc-dsh-sidebar-hidden'); };
      }, [enabled, webOpen]);

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', {
          className: 'dsc-surface',
          role: enabled ? 'region' : undefined,
          'aria-label': enabled ? tr('chat.name') : undefined,
          'aria-hidden': enabled ? undefined : 'true',
          style: {
            ...themeVars,
            left: enabled && webOpen ? 0 : sidebar.left,
            top: sidebar.top,
            display: enabled ? 'flex' : 'none',
          },
        },
        h('div', { className: 'dsc-body' },
          h('div', { className: 'dsc-guest', ref: guest.hostRef }),
          enabled && guest.phase !== 'ready'
            ? h(GuestVeil, {
              phase: guest.phase, error: guest.error, restoring: guest.restoring,
              onRetry: guest.reload,
            })
            : null,
          enabled && guest.phase === 'ready' && !webOpen && sidebar.width >= 100
            ? h('button', {
              type: 'button',
              className: 'dsc-site-refresh',
              title: tr('refresh'),
              'aria-label': tr('refresh'),
              onClick: refreshPage,
            })
            : null,
          enabled && (webOpen || sidebar.width < 100)
            ? h(FloatingProductTrigger, { onRefresh: refreshPage, canRefresh: guest.phase === 'ready' })
            : null,
          enabled && guest.notice !== ''
            ? h('div', { className: 'dsc-notice', role: 'status' }, guest.notice)
            : null)));
    }

    /* ----------------------------------------------------------------- css */

    const CSS = `
html.dsc-dsh-sidebar-hidden [data-slot="sidebar"]{display:none!important}
.dsc-surface{position:fixed;right:0;bottom:0;z-index:2147482000;display:flex;flex-direction:column;pointer-events:auto;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff));border-left:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));font-family:inherit;font-size:13px;line-height:1.45}
.dsc-body{position:relative;flex:1;min-height:0;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff));overflow:hidden}
.dsc-guest{position:absolute;inset:0}
.dsc-webview{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff))}
.dsc-site-refresh{position:absolute;left:22px;top:21px;z-index:5;display:flex;align-items:center;justify-content:center;width:32px;height:24px;padding:0;border:0;background:transparent;color:#4D6BFE;cursor:pointer;border-radius:6px}
.dsc-site-refresh:hover{background:rgba(77,107,254,.08)}
.dsc-site-refresh:focus-visible{outline:2px solid rgba(77,107,254,.45);outline-offset:2px}
.dsc-veil{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:var(--dsc-bg, var(--dsw-alias-bg-base, #ffffff))}
.dsc-veil-inner{max-width:440px;display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px;text-align:center}
.dsc-veil-mark{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:rgba(77,107,254,.1);border:1px solid rgba(77,107,254,.2);margin-bottom:2px}
.dsc-veil-title{font-size:14px;font-weight:600;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115))}
.dsc-veil-body{font-size:12px;line-height:1.6;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));word-break:break-word}
.dsc-veil-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:6px}
.dsc-btn{height:30px;padding:0 12px;border:1px solid var(--dsc-border2, var(--dsw-alias-border-l2, #d0d5dd));border-radius:8px;background:transparent;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));font:inherit;font-size:12px;cursor:pointer}
.dsc-btn:hover{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3))}
.dsc-btn-primary{border-color:transparent;background:#4D6BFE;color:#fff}
.dsc-btn-primary:hover{background:#4360E8}
.dsc-spinner{width:22px;height:22px;border-radius:50%;border:2px solid var(--dsc-border2, var(--dsw-alias-border-l2, #d0d5dd));border-top-color:#4D6BFE;animation:dsc-spin .8s linear infinite}
.dsc-notice{position:absolute;left:14px;bottom:14px;z-index:4;max-width:min(420px,calc(100% - 28px));padding:8px 12px;border-radius:10px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));background:var(--dsc-overlay, var(--dsw-alias-bg-overlay, #ffffff));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));box-shadow:0 8px 24px rgba(0,0,0,.18);font-size:12px}
.dsc-menu{position:fixed;z-index:2147483000;box-sizing:border-box;padding:6px;border-radius:12px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));background:var(--dsc-menu, var(--dsw-menu-surface-fill, var(--dsw-alias-bg-overlay, #ffffff)));color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));box-shadow:0 18px 44px rgba(0,0,0,.26),0 2px 8px rgba(0,0,0,.12);-webkit-app-region:no-drag;animation:dsc-pop .12s ease-out}
.dsc-item{width:100%;display:flex;align-items:center;gap:10px;padding:8px 9px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.dsc-item:hover,.dsc-item:focus-visible{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3));outline:none}
.dsc-item[aria-checked="true"]{background:var(--dsc-layer2, var(--dsw-alias-bg-layer-2, #f0f1f3))}
.dsc-item-compact{padding-top:6px;padding-bottom:6px}
.dsc-item-icon{width:24px;height:24px;flex:none;display:flex;align-items:center;justify-content:center;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115))}
.dsc-item-icon-muted{color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085))}
.dsc-item-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.dsc-item-title{font-size:13px;font-weight:500;line-height:1.35;color:var(--dsc-label, var(--dsw-alias-label-primary, #0f1115));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-item-desc{font-size:11.5px;line-height:1.35;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-check{color:var(--dsc-brand, var(--dsw-alias-brand-primary, #4D6BFE));flex:none}
.dsc-divider{height:1px;margin:6px 4px;background:var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec))}
.dsc-foot{padding:4px 9px 3px;font-size:10.5px;color:var(--dsc-label2, var(--dsw-alias-label-secondary, #667085));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsc-glyph svg{width:100%;height:100%;display:block}
.dsc-chevron{color:currentColor;opacity:.72;flex:none}
.dsc-mark-trigger{display:inline-flex;align-items:center;gap:1px;height:24px;padding:0 2px;margin:0 -2px;border-radius:6px;cursor:pointer;-webkit-app-region:no-drag}
.dsc-mark-trigger:hover{background:rgba(127,127,127,.14)}
.dsc-mark-trigger:active{background:rgba(127,127,127,.2)}
.dsc-wordmark{position:relative;display:inline-flex;align-items:center;width:156px;height:24px;flex:none;cursor:pointer;border-radius:4px;-webkit-app-region:no-drag}
.dsc-wordmark:hover{opacity:.85}
.dsc-wordmark-art{display:block;width:156px;height:24px;flex:none}
.dsc-wordmark-art svg{width:156px;height:24px;display:block}
.dsc-wordmark-badge{position:absolute;left:66.2%;top:22.9%;width:33.4%;height:58.4%;border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;letter-spacing:.02em;line-height:1;overflow:hidden;white-space:nowrap}
.dsc-floating-trigger{position:absolute;top:4px;left:4px;z-index:3;width:190px;height:44px;display:flex;align-items:center;gap:2px;padding:0 6px;border:1px solid var(--dsc-border, var(--dsw-alias-border-l1, #e4e7ec));border-radius:10px;background:var(--dsc-float-bg, #ffffff);box-shadow:0 2px 8px rgba(0,0,0,.08);color:inherit;-webkit-app-region:no-drag}
.dsc-floating-whale{display:flex;align-items:center;justify-content:center;width:26px;height:34px;flex:none;padding:0;border:0;border-radius:7px;background:transparent;color:inherit;cursor:pointer}
.dsc-floating-whale:hover{background:rgba(77,107,254,.1)}
.dsc-floating-whale-static{cursor:default}
.dsc-floating-menu{display:flex;align-items:center;gap:5px;height:100%;flex:1;min-width:0;padding:0 2px;border:0;border-radius:7px;background:transparent;color:inherit;cursor:pointer}
.dsc-floating-menu:hover{background:rgba(77,107,254,.06)}
.dsc-floating-brand{position:relative;display:block;width:120px;height:18px;flex:none}
.dsc-floating-brand .dsc-wordmark-art{width:120px;height:18px}
.dsc-floating-brand .dsc-wordmark-art svg{width:120px;height:18px}
.dsc-floating-brand .dsc-wordmark-badge{left:66.2%;top:22.9%;width:33.4%;height:58.4%;font-size:7px}
@keyframes dsc-spin{to{transform:rotate(360deg)}}
@keyframes dsc-pop{from{opacity:0;transform:translateY(-3px) scale(.99)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.dsc-spinner{animation-duration:2s}.dsc-menu{animation:none}}
`;

    /* ---------------------------------------------------------------- apply */

    const DICT = {
      zh: {
        'switch.label': '切换 DeepSeek 产品',
        'menu.label': '切换产品',
        'harness.name': 'DeepSeek Harness',
        'harness.desc': '工作区、智能体与工具',
        'chat.name': 'DeepSeek 聊天',
        'chat.desc': '免费网页版对话',
        'menu.foot': '登录只保存在本机',
        'webSidebar': '网页侧栏',
        'webSidebar.openDesc': '展开后聊天侧栏替换 DSH 侧栏',
        'webSidebar.closeDesc': '收起后恢复 DSH 侧栏',
        'open.browser': '在浏览器中打开',
        'refresh': '刷新网页',
        'back': '返回 Harness',
        'loading.title': '正在打开 DeepSeek 聊天…',
        'loading.body': '首次打开需要几秒；登录后可以直接在下方输入。',
        'loading.restore': '正在恢复 DeepSeek 登录…',
        'loading.restoreBody': '正在把本机保存的登录状态交给网页版。',
        'login.expired': '登录已过期，请在页面中重新登录。',
        'error.title': '网页没有加载成功',
        'error.body': '可以重试，或改用系统浏览器打开。',
        'error.load': '网页加载失败',
        'error.attachTitle': '网页容器未能启动',
        'error.attachBody': '当前窗口拒绝了内嵌网页。请重试，或改用系统浏览器。',
        'error.timeoutTitle': '网页加载超时',
        'error.timeoutBody': '网络较慢或网页暂时不可用。可以重试。',
        'error.unsupportedTitle': '当前环境无法内嵌网页',
        'error.unsupportedBody': 'DeepSeek 聊天需要 DSH 桌面应用的内嵌网页能力。在浏览器中打开即可继续。',
        'error.gone': '网页进程意外退出。可以重试。',
        'retry': '重试',
      },
      en: {
        'switch.label': 'Switch DeepSeek product',
        'menu.label': 'Switch product',
        'harness.name': 'DeepSeek Harness',
        'harness.desc': 'Workspaces, agents and tools',
        'chat.name': 'DeepSeek chat',
        'chat.desc': 'Free web chat',
        'menu.foot': 'Sign-in is stored only on this device',
        'webSidebar': 'Web sidebar',
        'webSidebar.openDesc': 'Open it to replace the DSH sidebar',
        'webSidebar.closeDesc': 'Close it to restore the DSH sidebar',
        'open.browser': 'Open in browser',
        'refresh': 'Reload page',
        'back': 'Back to Harness',
        'loading.title': 'Opening DeepSeek chat…',
        'loading.body': 'The first open takes a few seconds; type below once it is ready.',
        'loading.restore': 'Restoring DeepSeek sign-in…',
        'loading.restoreBody': 'Handing the locally saved session to the web page.',
        'login.expired': 'The sign-in expired. Please sign in again on the page.',
        'error.title': 'The page did not load',
        'error.body': 'Retry, or open it in your system browser.',
        'error.load': 'The page failed to load',
        'error.attachTitle': 'The web container did not start',
        'error.attachBody': 'This window refused the embedded page. Retry, or open it in your browser.',
        'error.timeoutTitle': 'The page timed out',
        'error.timeoutBody': 'The network or the site is slow. You can retry.',
        'error.unsupportedTitle': 'Embedded pages are unavailable here',
        'error.unsupportedBody': 'DeepSeek chat needs the DSH desktop embedded-web capability. Open it in your browser instead.',
        'error.gone': 'The page process exited. You can retry.',
        'retry': 'Retry',
      },
    };

    return {
      inject: ['slots', 'theme', 'locale'],
      apply(ctx) {
        localeService = ctx.locale;
        themeService = ctx.theme;
        tr = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, DICT), 'deepseek-chat-switch: dictionaries');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'deepseek-chat-switch.surface', order: 60,
        }, ContentSurface));
        ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.register({
          name: 'sidebar.brand.mark', priority: -1,
        }, BrandMarkSwitcher));
        ctx.slots.inject('sidebar.brand.name', () => ctx.slots.register({
          name: 'sidebar.brand.name', priority: -1,
        }, BrandNameSwitcher));
      },
    };
  },
});
